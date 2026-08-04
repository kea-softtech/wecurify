/* eslint-disable @typescript-eslint/no-explicit-any */
import { crud } from "@/src/lib/crud";
import { prisma } from "@/src/lib/dbconnection";
import {
  createClinic,
  createShiftWithSlots,
  insertClinicScheduleWithSlots,
  updateClinicScheduleWithSlots,
  updateClinicServices,
  updateShiftWithSlots,
} from "@/src/lib/relationTransform";
import ImageKit from "imagekit";
import { NextRequest, NextResponse } from "next/server";

const allowedModels = [
  "doctors",
  "ClinicService",
  "hospitals",
  "Patient",
  "subscriptionplans",
  "documents",
  "DoctorDegree",
  "specialization",
  "Service",
  "Clinic",
  "Document",
  "Work",
  "Laboratory",
  "LaboratoryWork",
  "Patient",
  "ClinicSchedule",
  "ClinicSlots",
  "ClinicShift",
  "DoctorEducation",
  "DoctorExperience",
  "Treatment",
  "DoctorMedicine",
  "Appointment",
  "accessModules",
  "AccessModule",
  "Assistant",
  "assistantModule",
  "Inventory",
  "InventoryItem",
  "Manufacturer",
  "Category",
  "GeneralInfo",
  "FollowUp",
  "Premedication",
  "Consultation",
  "SubCategory",
  "ConsultationSymptom",
  "ConsultationMedicine",
  "ConsultationTreatment",
  "ConsultationTest",
  "LabTest",
  "Symptom",
];

function validateModel(model: string) {
  if (!allowedModels.includes(model)) {
    throw new Error(`Model '${model}' is not allowed.`);
  }
  return model;
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ model: string }> },
) {
  try {
    const { model } = await params;
    const validmodel = validateModel(model);
    const body = await req.json();

    if (validmodel === "Clinic") {
      const clinic = await createClinic(body);
      return NextResponse.json({ data: clinic });
    }

    if (validmodel === "ClinicSchedule") {
      const schedule = await insertClinicScheduleWithSlots(body);
      return NextResponse.json({ data: schedule });
    }

    if (validmodel === "ClinicShift") {
      const shift = await createShiftWithSlots(body);
      return NextResponse.json({ data: shift });
    }
    if (validmodel === "Assistant") {
      const assistant = await prisma.assistant.create({
        data: {
          doctorId: body.doctorId,
          username: body.username,
          password: body.password,
          email: body.email,
          mobile: body.mobile,
        },
      });

      if (body.moduleIds?.length) {
        await prisma.assistantModule.createMany({
          data: body.moduleIds.map((moduleId: string) => ({
            assistantId: assistant.id,
            moduleId,
          })),
        });
      }
      return NextResponse.json({ data: assistant });
    }

    // Generic create for all other models
    const created = await crud.create(validmodel as keyof typeof prisma, body);

    return NextResponse.json({ data: created });
  } catch (error) {
    console.error("POST error:", error);

    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ model: string }> },
) {
  try {
    const { model } = await params;
    const validmodel = validateModel(model);
    const url = new URL(req.url);

    // const where: any = {};

    // const queryFields = ["id", "clinicId", "shiftId", "scheduleId"];

    // queryFields.forEach((field) => {
    //   const v = url.searchParams.get(field);
    //   if (v) where[field] = v;
    // });
    const where: any = {};
    console.log("--------", where);
    const queryFields = [
      "id",
      "clinicId",
      "shiftId",
      "scheduleId",
      "doctorId",
      "status",
      "parentDoctorId",
      "appointmentId",
      "consultationId",
      "labworkId",
    ];

    queryFields.forEach((field) => {
      const v = url.searchParams.get(field);
      if (v) where[field] = v;
    });

    const search = url.searchParams.get("search");
    if (search && validmodel === "Patient") {
      where.OR = [
        {
          mobile: {
            contains: search,
          },
        },
      ];
    }
    const include: any = {};

    const includeMap: any = {
      Clinic: {
        services: {
          include: {
            service: true,
          },
        },

        schedules: {
          orderBy: {
            createdAt: "asc",
          },

          include: {
            shifts: {
              orderBy: {
                createdAt: "asc",
              },

              include: {
                slots: {
                  orderBy: {
                    startTime: "asc",
                  },
                },
              },
            },
          },
        },

        document: true,
        labwork: true,
      },
      ClinicSchedule: {
        shifts: {
          include: {
            slots: true,
          },
        },
      },
      LaboratoryWork: {
        clinic: true,
        lab: true,
        patient: true,
        doctor: true,
      },
      Appointment: {
        clinic: {
          include: {
            document: true,
          },
        },
        doctor: true,
        slot: true,
        patient: true,
        followup: {
          include: {
            slots: true,
          },
        },
        consultations: {
          include: {
            symptoms: {
              include: {
                symptom: true,
              },
            },

            medicines: {
              include: {
                medicine: true,
              },
            },

            treatment: {
              include: {
                treatment: true,
                assignedDoctor: true,
              },
            },

            tests: {
              include: {
                test: true,
              },
            },

            preMedication: true,

            document: true,
          },
        },
      },
      DoctorEducation: {
        degree: true,
        specialization: true,
      },
      Assistant: {
        assistantModule: {
          include: {
            accessModules: true,
          },
        },
      },
      ConsultationTreatment: {
        treatment: true,
        assignedDoctor: true,
      },
      ConsultationMedicine: {
        medicine: true,
      },
      ConsultationSymptom: {
        symptom: true,
      },
      ConsultationTest: {
        test: true,
      },
      FollowUp: {
        appointment: true,
        slots: true,
      },
      Inventory: {
        doctor: true,
      },
    };

    if (includeMap[validmodel]) Object.assign(include, includeMap[validmodel]);
    const includeParam = url.searchParams.get("include");
    if (includeParam) {
      try {
        Object.assign(include, JSON.parse(includeParam));
      } catch (e) {
        console.error("Invalid include JSON:", includeParam);
      }
    }

    const orderBy: any = {};
    const orderField = url.searchParams.get("orderbyField");
    const orderDir = url.searchParams.get("orderbyDirection");

    if (orderField && ["asc", "desc"].includes(orderDir || "")) {
      orderBy[orderField] = orderDir;
    } else {
      orderBy.id = "desc";
    }

    const many = !where.id;

    const pageParam = Number(url.searchParams.get("page") || 1);
    const limitParam = Number(url.searchParams.get("limit"));

    const isPaginationRequested = pageParam || limitParam;

    const page = Number(pageParam || 1);
    const limit = Number(limitParam || 8);

    const skip = isPaginationRequested ? (page - 1) * limit : undefined;

    // console.log("requested model:", validmodel);
    // console.log("delegate exists:", !!(prisma as any)[validmodel]);
    // console.log(
    //   "available delegates:",
    //   Object.keys(prisma).filter(
    //     (k) => typeof (prisma as any)[k]?.findMany === "function",
    //   ),
    // );
    const result = many
      ? await (prisma as any)[validmodel].findMany({
          where,
          include,
          orderBy,
          ...(isPaginationRequested && { skip, take: limit }),
        })
      : await (prisma as any)[validmodel].findUnique({ where, include });

    if (!result) return NextResponse.json({ data: null });

    if (many && isPaginationRequested) {
      const total = await (prisma as any)[validmodel].count({ where });
      console.log(total, "total");
      return NextResponse.json({
        data: result,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    }
    if (!many && validmodel === "Assistant" && result) {
      return NextResponse.json({
        data: {
          ...result,
          moduleIds: result.assistantModule.map((item: any) => item.moduleId),
        },
      });
    }
    return NextResponse.json({ data: result });
  } catch (error) {
    console.error(" GET ERROR:", error);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ model: string }> },
) {
  try {
    const { model } = await params;
    const validmodel = validateModel(model);
    const body = await req.json();
    const { where, data, many } = body;

    console.log("DATA RECEIVED:", data);
    const updatedData = data;

    if (model === "ClinicService") {
      const clinicId = data?.clinicId ?? where?.id ?? where?.clinicId;
      const serviceIds = Array.isArray(data)
        ? data
        : (data?.serviceIds ?? data?.services);

      if (!clinicId || !Array.isArray(serviceIds)) {
        return NextResponse.json(
          { message: "Invalid ClinicService payload" },
          { status: 400 },
        );
      }

      const updatedClinic = await updateClinicServices(clinicId, serviceIds);

      return NextResponse.json(updatedClinic);
    }
    if (validmodel === "ClinicSchedule") {
      const scheduleId = where?.id;
      const update = await updateClinicScheduleWithSlots(
        scheduleId,
        updatedData,
      );

      return NextResponse.json({
        data: update,
      });
    }
    if (validmodel === "Assistant") {
      // Update assistant details
      const assistant = await prisma.assistant.update({
        where: {
          id: where.id,
        },
        data: {
          username: updatedData.username,
          email: updatedData.email,
          mobile: updatedData.mobile,
          ...(updatedData.password ? { password: updatedData.password } : {}),
        },
      });

      // Existing module mappings
      const existingModules = await prisma.assistantModule.findMany({
        where: {
          assistantId: where.id,
        },
        select: {
          moduleId: true,
        },
      });

      const existingIds = existingModules.map((item) => item.moduleId);
      const selectedIds = updatedData.moduleIds || [];

      // Modules to add
      const modulesToAdd = selectedIds.filter(
        (id: string) => !existingIds.includes(id),
      );

      // Modules to remove
      const modulesToRemove = existingIds.filter(
        (id: string) => !selectedIds.includes(id),
      );

      // Insert new modules
      if (modulesToAdd.length > 0) {
        await prisma.assistantModule.createMany({
          data: modulesToAdd.map((moduleId: string) => ({
            assistantId: where.id,
            moduleId,
          })),
          skipDuplicates: true,
        });
      }

      // Delete unchecked modules
      if (modulesToRemove.length > 0) {
        await prisma.assistantModule.deleteMany({
          where: {
            assistantId: where.id,
            moduleId: {
              in: modulesToRemove,
            },
          },
        });
      }

      return NextResponse.json({
        data: assistant,
      });
    }

    if (validmodel === "ClinicShift") {
      const id = where?.id;
      const update = updateShiftWithSlots(id, updatedData);
      return NextResponse.json({
        data: update,
      });
    }
    const updated = many
      ? await crud.updateMany(validmodel as any, where, updatedData)
      : await crud.update(validmodel as any, where, updatedData);

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("PUT error:", error);
    return NextResponse.json(
      {
        message: error.message,
        error: String(error),
      },
      { status: 500 },
    );

    // return NextResponse.json({ message: "PUT failed" }, { status: 400 });
  }
}

const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
});

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ model: string }> },
) {
  try {
    const validModel = validateModel((await params).model);
    const body = await req.json().catch(() => ({}));
    const where = body?.where ?? {};

    if (!where?.id) {
      return NextResponse.json(
        { error: "Missing 'id' in request body" },
        { status: 400 },
      );
    }

    const entityMap: Record<string, any> = {
      // Hospital: {
      //   field: "hospitalId",
      //   folder: "HOSPITAL",
      // },
      Consultation: {
        field: "consultationId",
        folder: "CONSULTATION",
      },
      Clinic: {
        field: "clinicId",
        folder: "CLINIC",
      },
    };

    if (entityMap[validModel]) {
      const { field, folder } = entityMap[validModel];

      const docs = await prisma.document.findMany({
        where: { [field]: where.id },
      });

      for (const doc of docs) {
        try {
          await imagekit.deleteFile(doc.fileId);
          await imagekit.purgeCache(doc.fileUrl);
          //  console.log("Deleted file:", doc.fileId);
        } catch (err) {
          console.error("Failed to delete ImageKit file:", doc.fileId);
        }
      }

      try {
        await imagekit.deleteFolder(`/wecurify/${folder}/${where.id}`);
      } catch (err) {
        console.error("Failed to delete folder");
      }
    }
    if (validModel === "Assistant") {
      const deleted = await prisma.assistant.delete({
        where: {
          id: where.id,
        },
      });

      return NextResponse.json({
        data: deleted,
      });
    }
    const deleted = await crud.remove(validModel as any, where);

    return NextResponse.json({ data: deleted }, { status: 200 });
  } catch (error) {
    console.error("DELETE error:", error);

    return NextResponse.json(
      { error: "Server Error: not able to delete by id" },
      { status: 400 },
    );
  }
}

// import { crud } from "@/src/lib/crud";
// import { prisma } from "@/src/lib/dbconnection";
// import ImageKit from "imagekit";
// import { NextRequest, NextResponse } from "next/server";

// // const allowedModels = ["DoctorDegree"];

// const allowedModels: PrismaModels[] = ["doctor", "appointment", "DoctorDegree"];
// // const allowedModels: PrismaModels[] = [""];

// function validateModel(model: string): PrismaModels {
//   if (!(model in prisma) || !allowedModels.includes(model as PrismaModels)) {
//     throw new Error(`Model '${model}' is not allowed.`);
//   }
//   return model as PrismaModels;
// }

// export async function POST(
//   req: NextRequest,
//   { params }: { params: { model: string } },
// ) {
//   try {
//     const { model } = params;
//     const validModel = validateModel(model);
//     const body = await req.json();
//     console.log("POST body:---------", body);

//     try {
//       const created = await crud.create(validModel, body);
//       return NextResponse.json({ data: created });
//     } catch (err) {
//       console.error("Doctor create failed:", err);
//       return NextResponse.json(
//         { error: "Failed to create doctor" },
//         { status: 500 },
//       );
//     }
//   } catch (error) {
//     console.error("POST error:", error);
//     return NextResponse.json({ message: "server error" }, { status: 500 });
//   }
// }

// export async function GET(
//   req: NextRequest,
//   { params }: { params: { model: string } },
// ) {
//   try {
//     const { model } = params;
//     const validModel = validateModel(model);
//     const url = new URL(req.url);

//     const where: Record<string, unknown> = {};
//     const include: Record<string, unknown> = {};
//     const orderBy: Record<string, "asc" | "desc"> = {};

//     const id = url.searchParams.get("id");
//     if (id) where["id"] = id;

//     const includeParam = url.searchParams.get("include");
//     if (includeParam) {
//       try {
//         Object.assign(include, JSON.parse(includeParam));
//       } catch {
//         console.error("Invalid include JSON:", includeParam);
//       }
//     }

//     const orderField = url.searchParams.get("orderbyField");
//     const orderDir = url.searchParams.get("orderbyDirection");
//     if (orderField && (orderDir === "asc" || orderDir === "desc")) {
//       orderBy[orderField] = orderDir;
//     } else {
//       orderBy["id"] = "desc";
//     }

//     const many = !where["id"];
//     const page = Number(url.searchParams.get("page") || 1);
//     const limit = Number(url.searchParams.get("limit") || 8);
//     const skip = many ? (page - 1) * limit : undefined;

//     const result = many
//       ? await prisma[validModel].findMany({
//           where,
//           include,
//           orderBy,
//           ...(skip !== undefined && { skip, take: limit }),
//         })
//       : await prisma[validModel].findUnique({ where, include });

//     if (!result) return NextResponse.json({ data: null });

//     if (many) {
//       const total = await prisma[validModel].count({ where });
//       return NextResponse.json({
//         data: result,
//         pagination: {
//           total,
//           page,
//           limit,
//           totalPages: Math.ceil(total / limit),
//         },
//       });
//     }

//     return NextResponse.json({ data: result });
//   } catch (error) {
//     console.error("GET error:", error);
//     return NextResponse.json(
//       { error: (error as Error).message },
//       { status: 500 },
//     );
//   }
// }

// export async function PUT(
//   req: NextRequest,
//   { params }: { params: { model: string } },
// ) {
//   try {
//     const { model } = params;
//     const validModel = validateModel(model);
//     const body = await req.json();
//     const { where, data, many } = body;

//     const updated = many
//       ? await crud.updateMany(validModel, where, data)
//       : await crud.update(validModel, where, data);

//     return NextResponse.json(updated);
//   } catch (error) {
//     console.error("PUT error:", error);
//     return NextResponse.json(
//       { error: (error as Error).message },
//       { status: 400 },
//     );
//   }
// }

// const imagekit = new ImageKit({
//   publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
//   privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
//   urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
// });

// export async function DELETE(
//   req: NextRequest,
//   { params }: { params: { model: string } },
// ) {
//   try {
//     const { model } = params;
//     const validModel = validateModel(model);
//     const body = await req.json().catch(() => ({}));
//     const where = body?.where ?? {};

//     if (!where?.id) {
//       return NextResponse.json(
//         { error: "Missing 'id' in request body" },
//         { status: 400 },
//       );
//     }

//     const entityMap: Record<string, { field: string; folder: string }> = {
//       // Example:
//       // Hospital: { field: "hospitalId", folder: "HOSPITAL" },
//     };

//     // if (entityMap[validModel]) {
//     //   const { field, folder } = entityMap[validModel];

//     //   const docs = await prisma.document.findMany({
//     //     where: { [field]: where.id },
//     //   });

//     //   for (const doc of docs) {
//     //     try {
//     //       await imagekit.deleteFile(doc.fileId);
//     //       await imagekit.purgeCache(doc.fileUrl);
//     //       //  console.log("Deleted file:", doc.fileId);
//     //     } catch (err) {
//     //       console.error("Failed to delete ImageKit file:", doc.fileId);
//     //     }
//     //   }

//     //   try {
//     //     //  await imagekit.deleteFolder(`/wecurify/${folder}/${where.id}`);
//     //   } catch (err) {
//     //     console.error("Failed to delete folder");
//     //   }
//     // }

//     const deleted = await crud.remove(validModel, where);
//     return NextResponse.json({ data: deleted }, { status: 200 });
//   } catch (error) {
//     console.error("DELETE error:", error);
//     return NextResponse.json(
//       { error: (error as Error).message },
//       { status: 400 },
//     );
//   }
// }
