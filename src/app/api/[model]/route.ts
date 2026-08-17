/* eslint-disable @typescript-eslint/no-explicit-any */
import { crud } from "@/src/lib/crud";
import { prisma } from "@/src/lib/dbconnection";
import {
  createClinic,
  generateScheduleSlots,
  updateClinicServices,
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
  "Payment",
  "PdfUsage",
  "BillingInvoice",
  "BillingPayment",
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
    if (validmodel === "Inventory") {
      const created = await prisma.inventory.create({
        data: {
          ...body,
          remainingStock: body.quantity,
          totalUsedStock: 0,
        },
      });

      return NextResponse.json({ data: created });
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

    if (validmodel === "ClinicSchedule") {
      const today = new Date().toISOString().split("T")[0];

      const schedule = await prisma.clinicSchedule.create({
        data: {
          clinicId: body.clinicId,
          dayOfWeek: body.dayOfWeek,
          startTime: body.startTime,
          endTime: body.endTime,
          slotDuration: body.slotDuration,
          consultationFee: body.consultationFee,
          isActive: body.isActive ?? true,
        },
      });

      await generateScheduleSlots({
        scheduleId: schedule.id,
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        slotDuration: schedule.slotDuration,
        date: today,
      });

      const result = await prisma.clinicSchedule.findUnique({
        where: {
          id: schedule.id,
        },
        include: {
          slots: {
            orderBy: {
              startTime: "asc",
            },
          },
        },
      });

      return NextResponse.json({
        data: result,
      });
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
    if (validmodel === "LaboratoryWork") {
      const labId = url.searchParams.get("labId");
      const startDate = url.searchParams.get("startDate");
      const endDate = url.searchParams.get("endDate");

      if (labId) {
        where.labId = labId;
      }

      if (startDate && endDate) {
        const from = new Date(startDate);

        const to = new Date(endDate);
        to.setHours(23, 59, 59, 999);

        where.givenDate = {
          gte: from,
        };

        where.receivedDate = {
          lte: to,
        };
      }

      console.log("WHERE:", JSON.stringify(where, null, 2));
    }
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
            slots: {
              orderBy: {
                startTime: "asc",
              },
            },
          },
        },

        document: true,
        labwork: true,
      },
      ClinicSchedule: {
        slots: true,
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
        doctor: {
          include: {
            doctorEducations: {
              include: {
                specialization: true,
                degree: true,
              },
            },
          },
        },
        slot: {
          include: {
            schedule: true,
          },
        },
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
        outwardStocks: {
          orderBy: {
            outwardDate: "desc",
          },
        },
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

    if (validmodel === "Clinic") {
      const {
        services,
        schedules,
        documents,
        doctorId,
        id,
        createdAt,
        updatedAt,
        ...clinicData
      } = data;

      const updatedClinic = await crud.update(
        validmodel as any,
        where,
        clinicData,
      );

      if (Array.isArray(services)) {
        await updateClinicServices(where.id, services);
      }

      return NextResponse.json({
        success: true,
        data: updatedClinic,
      });
    }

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
    if (validmodel === "Inventory" && data?.extractQuantity !== undefined) {
      const extractQuantity = Number(data.extractQuantity);

      if (!where?.id) {
        return NextResponse.json(
          { message: "Inventory ID is required" },
          { status: 400 },
        );
      }

      if (!Number.isInteger(extractQuantity) || extractQuantity <= 0) {
        return NextResponse.json(
          { message: "Extract quantity must be greater than 0" },
          { status: 400 },
        );
      }

      try {
        const result = await prisma.$transaction(async (tx) => {
          const inventory = await tx.inventory.findUnique({
            where: {
              id: where.id,
            },
          });

          if (!inventory) {
            throw new Error("Inventory not found");
          }

          if (extractQuantity > inventory.remainingStock) {
            throw new Error(
              `Only ${inventory.remainingStock} stock is available`,
            );
          }

          // Update Inventory
          const updatedInventory = await tx.inventory.update({
            where: {
              id: where.id,
            },
            data: {
              remainingStock: {
                decrement: extractQuantity,
              },
              totalUsedStock: {
                increment: extractQuantity,
              },
            },
          });

          // Create Outward Stock record
          const outwardStock = await tx.outwardStock.create({
            data: {
              inventoryId: where.id,
              usedStock: extractQuantity,
            },
          });

          return {
            updatedInventory,
            outwardStock,
          };
        });

        return NextResponse.json({
          data: result.updatedInventory,
          outwardStock: result.outwardStock,
        });
      } catch (error) {
        return NextResponse.json(
          {
            message:
              error instanceof Error
                ? error.message
                : "Failed to extract stock",
          },
          { status: 400 },
        );
      }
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
