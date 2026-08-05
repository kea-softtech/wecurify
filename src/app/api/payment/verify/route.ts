// import { NextRequest, NextResponse } from "next/server";
// import crypto from "crypto";
// import { prisma } from "@/src/lib/dbconnection";

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();

//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,

//       consultationId,
//       appointmentId,

//       paidAmount,
//       extraFee,
//       totalAmount,
//     } = body;

//     // Verify Razorpay Signature
//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (expectedSignature !== razorpay_signature) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid payment signature",
//         },
//         { status: 400 },
//       );
//     }

//     // Fetch Appointment
//     const appointment = await prisma.appointment.findUnique({
//       where: {
//         id: appointmentId,
//       },
//       select: {
//         doctorId: true,
//         clinicId: true,
//         patientId: true,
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

//     // Previous payments
//     const previousPayments = await prisma.payment.findMany({
//       where: {
//         consultationId,
//       },
//       select: {
//         paidAmount: true,
//       },
//     });

//     const alreadyPaid = previousPayments.reduce(
//       (sum, item) => sum + Number(item.paidAmount),
//       0,
//     );

//     const currentPaid = Number(paidAmount);

//     const totalPaid = alreadyPaid + currentPaid;

//     const paymentStatus = totalPaid >= Number(totalAmount) ? "FULL" : "PARTIAL";

//     // Create payment
//     const payment = await prisma.payment.create({
//       data: {
//         appointmentId,
//         consultationId,

//         doctorId: appointment.doctorId,
//         clinicId: appointment.clinicId,
//         patientId: appointment.patientId,

//         paidAmount: currentPaid,
//         extraFee: Number(extraFee),
//         totalAmount: Number(totalAmount),

//         paymentMethod: "ONLINE",
//         status: paymentStatus,

//         orderId: razorpay_order_id,
//         paymentId: razorpay_payment_id,
//         signature: razorpay_signature,
//       },
//     });

//     // Update Appointment Status
//     await prisma.appointment.update({
//       where: {
//         id: appointmentId,
//       },
//       data: {
//         status: paymentStatus === "FULL" ? "IN_PROGRESS" : "DUEPAYMENT",
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       message: "Payment verified successfully",
//       payment,
//     });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Payment verification failed",
//       },
//       { status: 500 },
//     );
//   }
// }

import { prisma } from "@/src/lib/dbconnection";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      paymentMethod,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      consultationId,
      appointmentId,
      paidAmount,
      extraFee,
      totalAmount,
    } = body;

    // Validate appointment
    const appointment = await prisma.appointment.findUnique({
      where: {
        id: appointmentId,
      },
      select: {
        id: true,
        doctorId: true,
        clinicId: true,
        patientId: true,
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

    console.log("paymentMethod-----------", body);
    // Verify Razorpay only for online payment
    if (paymentMethod === "ONLINE") {
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid payment signature",
          },
          { status: 400 },
        );
      }
    }

    // Calculate previous paid amount
    const previousPayments = await prisma.payment.findMany({
      where: {
        consultationId,
      },
      select: {
        paidAmount: true,
      },
    });

    const alreadyPaid = previousPayments.reduce(
      (sum, payment) => sum + Number(payment.paidAmount),
      0,
    );

    const currentPaid = Number(paidAmount);

    const totalPaid = alreadyPaid + currentPaid;

    const paymentStatus = totalPaid >= Number(totalAmount) ? "FULL" : "PARTIAL";

    // Create payment
    const payment = await prisma.payment.create({
      data: {
        appointmentId,
        consultationId,

        doctorId: appointment.doctorId,
        clinicId: appointment.clinicId,
        patientId: appointment.patientId,

        paidAmount: currentPaid,
        extraFee: Number(extraFee),
        totalAmount: Number(totalAmount),

        paymentMethod,
        status: paymentStatus,

        orderId: paymentMethod === "ONLINE" ? razorpay_order_id : null,

        paymentId: paymentMethod === "ONLINE" ? razorpay_payment_id : null,

        signature: paymentMethod === "ONLINE" ? razorpay_signature : null,
      },
    });

    // Update appointment status
    await prisma.appointment.update({
      where: {
        id: appointmentId,
      },
      data: {
        status: paymentStatus === "FULL" ? "COMPLETED" : "DUEPAYMENT",
      },
    });

    return NextResponse.json({
      success: true,
      message: `${paymentMethod} payment successful`,
      payment,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Payment failed",
      },
      { status: 500 },
    );
  }
}
