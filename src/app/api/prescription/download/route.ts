// import { PRESCRIPTION_PDF_PRICE } from "@/src/component/interfaces/billing";
// import { prisma } from "@/src/lib/dbconnection";
// import { getBillingMonth } from "@/src/lib/prescriptionhelper";
// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();

//     const { appointmentId } = body;

//     if (!appointmentId) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Appointment ID is required",
//         },
//         { status: 400 },
//       );
//     }
//     const appointment = await prisma.appointment.findUnique({
//       where: {
//         id: appointmentId,
//       },
//       select: {
//         id: true,
//         doctorId: true,
//         clinicId: true,
//       },
//     });

//     if (!appointment) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Appointment not found",
//         },
//         { status: 404 },
//       );
//     }

//     const existingUsage = await prisma.pdfUsage.findUnique({
//       where: {
//         appointmentId,
//       },
//     });

//     if (existingUsage) {
//       return NextResponse.json({
//         success: true,
//         alreadyCharged: true,
//         amount: Number(existingUsage.amount),
//         usageId: existingUsage.id,
//       });
//     }

//     const billingMonth = getBillingMonth();

//     const usage = await prisma.pdfUsage.create({
//       data: {
//         appointmentId: appointment.id,

//         doctorId: appointment.doctorId,

//         clinicId: appointment.clinicId,

//         amount: PRESCRIPTION_PDF_PRICE,

//         billingMonth,
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       alreadyCharged: false,
//       amount: PRESCRIPTION_PDF_PRICE,
//       usageId: usage.id,
//     });
//   } catch (error) {
//     console.error("Prescription download billing error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to process prescription download",
//       },
//       { status: 500 },
//     );
//   }
// }

import { PRESCRIPTION_PDF_PRICE } from "@/src/component/interfaces/billing";
import { prisma } from "@/src/lib/dbconnection";
import { getBillingMonth } from "@/src/lib/prescriptionhelper";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { appointmentId } = await req.json();

    if (!appointmentId) {
      return NextResponse.json(
        {
          success: false,
          message: "Appointment ID is required",
        },
        { status: 400 },
      );
    }

    const appointment = await prisma.appointment.findUnique({
      where: {
        id: appointmentId,
      },
      select: {
        id: true,
        doctorId: true,
        clinicId: true,
      },
    });

    if (!appointment) {
      return NextResponse.json(
        {
          success: false,
          message: "Appointment not found",
        },
        { status: 404 },
      );
    }

    const existingUsage = await prisma.pdfUsage.findUnique({
      where: {
        appointmentId,
      },
    });

    if (existingUsage) {
      return NextResponse.json({
        success: true,
        alreadyCharged: true,
        amount: Number(existingUsage.amount),
        usageId: existingUsage.id,
      });
    }

    const billingMonth = getBillingMonth();

    const usage = await prisma.pdfUsage.create({
      data: {
        appointmentId: appointment.id,
        doctorId: appointment.doctorId,
        clinicId: appointment.clinicId,
        amount: PRESCRIPTION_PDF_PRICE,
        billingMonth,
      },
    });

    return NextResponse.json({
      success: true,
      alreadyCharged: false,
      amount: PRESCRIPTION_PDF_PRICE,
      usageId: usage.id,
    });
  } catch (error) {
    console.error("Prescription download billing error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process prescription download",
      },
      { status: 500 },
    );
  }
}
