import { prisma } from "@/src/lib/dbconnection";
import { ClinicSchedulePayload } from "../component/constants/wecurify";
import { generateSlots } from "./helperfunction";
// import { ClinicPayload } from "../app/api/clinicapi";
export function transformRelations(model: string, body: any) {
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
      create: body.schedules.map((schedule: any) => ({
        dayOfWeek: schedule.dayOfWeek,

        shifts: {
          create: schedule.shifts.map((shift: any) => ({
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

export async function createClinic(body: any) {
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
      select: {
        id: true,
      },
    });

    const incomingIds = payload.shifts.filter((s) => s.id).map((s) => s.id!);

    const shiftsToDelete = existingShifts.filter(
      (shift) => !incomingIds.includes(shift.id),
    );

    if (shiftsToDelete.length > 0) {
      await tx.clinicSlots.deleteMany({
        where: {
          shiftId: {
            in: shiftsToDelete.map((s) => s.id),
          },
        },
      });

      await tx.clinicShift.deleteMany({
        where: {
          id: {
            in: shiftsToDelete.map((s) => s.id),
          },
        },
      });
    }

    for (const shift of payload.shifts) {
      let shiftId = shift.id;

      if (shiftId) {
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

        await tx.clinicSlots.deleteMany({
          where: {
            shiftId,
          },
        });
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

        shiftId = createdShift.id;
      }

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
      });
    }

    return true;
  });
};
