import { prisma } from "@/src/lib/dbconnection";
import { Schedule } from "../component/interfaces/wecurify";
import { ClinicCreateInput } from "../generated/prisma/models";
import { createRazorpayLinkedAccount } from "./razorpayLinkedAccount";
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
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        slotDuration: schedule.slotDuration,
        consultationFee: schedule.consultationFee,
        isActive: schedule.isActive ?? true,
      })),
    };
  }

  return data;
}
type GenerateScheduleSlotsInput = {
  scheduleId: string;

  startTime: string;
  endTime: string;

  slotDuration: number;

  date: string;
};

export async function generateScheduleSlots({
  scheduleId,
  startTime,
  endTime,
  slotDuration,
  date,
}: GenerateScheduleSlotsInput) {
  const slots = [];

  let current = new Date(`${date}T${startTime}:00`);

  const scheduleEnd = new Date(`${date}T${endTime}:00`);

  while (current < scheduleEnd) {
    const slotEnd = new Date(current.getTime() + slotDuration * 60000);

    if (slotEnd > scheduleEnd) break;

    slots.push({
      scheduleId,
      startTime: new Date(current),
      endTime: slotEnd,
    });

    current = slotEnd;
  }

  if (slots.length) {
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
          slots: true,
        },
      },
    },
  });

  const today = new Date().toISOString().split("T")[0];

  for (const schedule of clinic.schedules) {
    await generateScheduleSlots({
      scheduleId: schedule.id,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      slotDuration: schedule.slotDuration,
      date: today,
    });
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
          slots: {
            orderBy: {
              startTime: "asc",
            },
          },
        },
      },
    },
  });

  return updatedClinic;
}

// export async function createClinic(body: ClinicCreateInput) {
//   if (!body.clinicEmail) {
//     throw new Error("Clinic email is required");
//   }

//   if (!body.clinicNumber) {
//     throw new Error("Clinic phone number is required");
//   }

//   if (!body.accountNumber) {
//     throw new Error("Clinic bank account number is required");
//   }

//   if (!body.IFSCcode) {
//     throw new Error("Clinic IFSC code is required");
//   }
//   const razorpayAccount = await createRazorpayLinkedAccount({
//     clinicName: body.clinicName,
//     clinicEmail: body.clinicEmail,
//     clinicNumber: body.clinicNumber,
//     address: body.address || "",
//     accountNumber: body.accountNumber,
//     IFSCcode: body.IFSCcode,
//   });

//   console.log("Razorpay Linked Account Created:", razorpayAccount);

//   const clinic = await prisma.clinic.create({
//     data: {
//       ...transformRelations("Clinic", body),

//       razorpayAccountId: razorpayAccount.id,
//       razorpayAccountStatus: razorpayAccount.status,
//       razorpayAccountCreatedAt: new Date(),
//     },

//     include: {
//       services: {
//         include: {
//           service: true,
//         },
//       },

//       schedules: {
//         include: {
//           slots: true,
//         },
//       },
//     },
//   });

//   const today = new Date().toISOString().split("T")[0];

//   for (const schedule of clinic.schedules) {
//     await generateScheduleSlots({
//       scheduleId: schedule.id,
//       startTime: schedule.startTime,
//       endTime: schedule.endTime,
//       slotDuration: schedule.slotDuration,
//       date: today,
//     });
//   }

//   const updatedClinic = await prisma.clinic.findUnique({
//     where: {
//       id: clinic.id,
//     },

//     include: {
//       services: {
//         include: {
//           service: true,
//         },
//       },

//       schedules: {
//         include: {
//           slots: {
//             orderBy: {
//               startTime: "asc",
//             },
//           },
//         },
//       },
//     },
//   });

//   return updatedClinic;
// }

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
