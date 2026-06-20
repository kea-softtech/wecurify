import { prisma } from "@/src/lib/dbconnection";
import {
  ClinicSchedulePayload,
  ClinicShiftPayload,
  CreateClinicPayload,
  Schedule,
  Shift,
} from "../component/constants/wecurify";
import { generateSlots } from "./helperfunction";
import { ClinicCreateInput } from "../generated/prisma/models";
// import { ClinicPayload } from "../app/api/clinicapi";
export function transformRelations(model: string, body: ClinicCreateInput) {
  const data = { ...body };

  if (model === "Clinic" && Array.isArray(body.services)) {
    data.services = {
      create: body.services.map((id: string) => ({
        service: {
          connect: { id },
        },
      })),
    };
  }

  if (model === "Clinic" && Array.isArray(body.schedules)) {
    data.schedules = {
      create: body.schedules.map((schedule: Schedule) => ({
        dayOfWeek: schedule.dayOfWeek,

        shifts: {
          create: schedule.shifts.map((shift: Shift) => ({
            shiftName: shift.shiftName,

            startTime: shift.startTime,
            endTime: shift.endTime,

            slotDuration: shift.slotDuration,
          })),
        },
      })),
    };
  }

  return data;
}

type GenerateShiftSlotsInput = {
  shiftId: string;

  startTime: string;
  endTime: string;

  slotDuration: number;

  date: string;
};

export async function generateShiftSlots({
  shiftId,
  startTime,
  endTime,
  slotDuration,
  date,
}: GenerateShiftSlotsInput) {
  const slots = [];

  let current = new Date(`${date}T${startTime}:00`);

  const shiftEnd = new Date(`${date}T${endTime}:00`);

  while (current < shiftEnd) {
    const slotEnd = new Date(current.getTime() + slotDuration * 60000);

    if (slotEnd > shiftEnd) break;

    slots.push({
      shiftId,

      startTime: new Date(current),
      endTime: slotEnd,
    });

    current = slotEnd;
  }

  if (slots.length > 0) {
    await prisma.clinicSlots.createMany({
      data: slots,
      skipDuplicates: true,
    });
  }

  return slots;
}

export async function createClinic(body: ClinicCreateInput) {
  const clinic = await prisma.clinic.create({
    data: transformRelations("Clinic", body),

    include: {
      services: {
        include: {
          service: true,
        },
      },

      schedules: {
        include: {
          shifts: {
            include: {
              slots: true,
            },
          },
        },
      },
    },
  });

  const today = new Date().toISOString().split("T")[0];

  for (const schedule of clinic.schedules) {
    for (const shift of schedule.shifts) {
      await generateShiftSlots({
        shiftId: shift.id,

        startTime: shift.startTime,
        endTime: shift.endTime,

        slotDuration: shift.slotDuration,

        date: today,
      });
    }
  }

  const updatedClinic = await prisma.clinic.findUnique({
    where: {
      id: clinic.id,
    },

    include: {
      services: {
        include: {
          service: true,
        },
      },

      schedules: {
        include: {
          shifts: {
            include: {
              slots: true,
            },
          },
        },
      },
    },
  });

  return updatedClinic;
}

export const updateClinicServices = async (
  clinicId: string,
  serviceIds: string[],
) => {
  const existing = await prisma.clinicService.findMany({
    where: { clinicId },
    select: {
      serviceId: true,
    },
  });

  const existingIds = existing.map((x) => x.serviceId);

  const toAdd = serviceIds.filter((id) => !existingIds.includes(id));

  const toRemove = existingIds.filter((id) => !serviceIds.includes(id));

  await prisma.$transaction([
    prisma.clinicService.deleteMany({
      where: {
        clinicId,
        serviceId: {
          in: toRemove,
        },
      },
    }),

    prisma.clinicService.createMany({
      data: toAdd.map((serviceId) => ({
        clinicId,
        serviceId,
      })),
      skipDuplicates: true,
    }),
  ]);

  return {
    success: true,
  };
};

export const insertClinicScheduleWithSlots = async (
  payload: ClinicSchedulePayload,
) => {
  return prisma.$transaction(async (tx) => {
    const schedule = await tx.clinicSchedule.create({
      data: {
        clinicId: payload.clinicId,
        dayOfWeek: payload.dayOfWeek,
      },
    });

    for (const shift of payload.shifts) {
      const createdShift = await tx.clinicShift.create({
        data: {
          scheduleId: schedule.id,
          shiftName: shift.shiftName,
          startTime: shift.startTime,
          endTime: shift.endTime,
          slotDuration: shift.slotDuration,
          isActive: shift.isActive,
        },
      });

      const slots = generateSlots(
        shift.startTime,
        shift.endTime,
        shift.slotDuration,
      );

      await tx.clinicSlots.createMany({
        data: slots.map((slot) => ({
          shiftId: createdShift.id,
          startTime: slot.startTime,
          endTime: slot.endTime,
        })),
      });
    }

    return schedule;
  });
};

export const updateClinicScheduleWithSlots = async (
  scheduleId: string,
  payload: ClinicSchedulePayload,
) => {
  return prisma.$transaction(async (tx) => {
    await tx.clinicSchedule.update({
      where: {
        id: scheduleId,
      },
      data: {
        dayOfWeek: payload.dayOfWeek,
      },
    });

    const existingShifts = await tx.clinicShift.findMany({
      where: {
        scheduleId,
      },
      include: {
        slots: true,
      },
    });

    const incomingIds = payload.shifts.filter((s) => s.id).map((s) => s.id!);

    const shiftsToDelete = existingShifts.filter(
      (shift) => !incomingIds.includes(shift.id),
    );

    // Delete removed shifts
    for (const shift of shiftsToDelete) {
      const bookedSlots = shift.slots.filter((slot) => slot.isBooked);

      if (bookedSlots.length > 0) {
        throw new Error(
          `Cannot delete shift "${shift.shiftName}" because it contains booked slots.`,
        );
      }

      await tx.clinicSlots.deleteMany({
        where: {
          shiftId: shift.id,
        },
      });

      await tx.clinicShift.delete({
        where: {
          id: shift.id,
        },
      });
    }

    // Update/Create shifts
    for (const shift of payload.shifts) {
      const shiftId = shift.id;

      if (shiftId) {
        const existingShift = existingShifts.find((s) => s.id === shiftId);

        if (!existingShift) continue;

        const timingsChanged =
          existingShift.startTime !== shift.startTime ||
          existingShift.endTime !== shift.endTime ||
          existingShift.slotDuration !== shift.slotDuration;

        if (timingsChanged) {
          const bookedSlots = existingShift.slots.filter(
            (slot) => slot.isBooked,
          );

          if (bookedSlots.length > 0) {
            throw new Error(
              `Cannot modify timing of shift "${shift.shiftName}" because booked appointments exist.`,
            );
          }
        }

        await tx.clinicShift.update({
          where: {
            id: shiftId,
          },
          data: {
            shiftName: shift.shiftName,
            startTime: shift.startTime,
            endTime: shift.endTime,
            slotDuration: shift.slotDuration,
            isActive: shift.isActive,
          },
        });

        if (timingsChanged) {
          await tx.clinicSlots.deleteMany({
            where: {
              shiftId,
            },
          });

          const slots = generateSlots(
            shift.startTime,
            shift.endTime,
            shift.slotDuration,
          );

          await tx.clinicSlots.createMany({
            data: slots.map((slot) => ({
              shiftId,
              startTime: slot.startTime,
              endTime: slot.endTime,
            })),
            skipDuplicates: true,
          });
        }
      } else {
        const createdShift = await tx.clinicShift.create({
          data: {
            scheduleId,
            shiftName: shift.shiftName,
            startTime: shift.startTime,
            endTime: shift.endTime,
            slotDuration: shift.slotDuration,
            isActive: shift.isActive,
          },
        });

        const slots = generateSlots(
          shift.startTime,
          shift.endTime,
          shift.slotDuration,
        );

        await tx.clinicSlots.createMany({
          data: slots.map((slot) => ({
            shiftId: createdShift.id,
            startTime: slot.startTime,
            endTime: slot.endTime,
          })),
          skipDuplicates: true,
        });
      }
    }

    return true;
  });
};

export const createShiftWithSlots = async (payload: ClinicShiftPayload) => {
  return prisma.$transaction(async (tx) => {
    const shift = await tx.clinicShift.create({
      data: {
        scheduleId: payload.scheduleId,
        shiftName: payload.shiftName,
        startTime: payload.startTime,
        endTime: payload.endTime,
        slotDuration: payload.slotDuration,
        isActive: true,
      },
    });

    const slots = generateSlots(
      payload.startTime,
      payload.endTime,
      payload.slotDuration,
    );

    if (slots.length > 0) {
      await tx.clinicSlots.createMany({
        data: slots.map((slot) => ({
          shiftId: shift.id,
          startTime: slot.startTime,
          endTime: slot.endTime,
        })),
        skipDuplicates: true,
      });
    }

    return tx.clinicShift.findUnique({
      where: {
        id: shift.id,
      },
      include: {
        slots: {
          orderBy: {
            startTime: "asc",
          },
        },
      },
    });
  });
};

export const updateShiftWithSlots = async (
  shiftId: string,
  payload: ClinicShiftPayload,
) => {
  return prisma.$transaction(
    async (tx) => {
      const existingShift = await tx.clinicShift.findUnique({
        where: {
          id: shiftId,
        },
        include: {
          slots: true,
        },
      });

      if (!existingShift) {
        throw new Error("Shift not found");
      }

      const timingChanged =
        existingShift.startTime !== payload.startTime ||
        existingShift.endTime !== payload.endTime ||
        existingShift.slotDuration !== payload.slotDuration;

      if (timingChanged) {
        const bookedSlots = existingShift.slots.filter((slot) => slot.isBooked);

        if (bookedSlots.length > 0) {
          throw new Error(
            "Cannot change shift timing because booked slots exist.",
          );
        }
      }

      const updatedShift = await tx.clinicShift.update({
        where: {
          id: shiftId,
        },
        data: {
          shiftName: payload.shiftName,
          startTime: payload.startTime,
          endTime: payload.endTime,
          slotDuration: payload.slotDuration,
        },
      });

      if (timingChanged) {
        await tx.clinicSlots.deleteMany({
          where: {
            shiftId,
          },
        });

        const slots = generateSlots(
          payload.startTime,
          payload.endTime,
          payload.slotDuration,
        );

        await tx.clinicSlots.createMany({
          data: slots.map((slot) => ({
            shiftId,
            startTime: slot.startTime,
            endTime: slot.endTime,
          })),
          skipDuplicates: true,
        });
      }

      return tx.clinicShift.findUnique({
        where: {
          id: shiftId,
        },
        include: {
          slots: {
            orderBy: {
              startTime: "asc",
            },
          },
        },
      });
    },
    {
      timeout: 15000, // 15 sec
      maxWait: 10000,
    },
  );
};
