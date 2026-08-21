import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { prisma } from "@/src/lib/dbconnection";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// do not remove commented code
// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const { appointmentId, consultationId, paidAmount, extraFee, totalAmount } =
//       body;

//     if (!appointmentId || !consultationId) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Missing payment information",
//         },
//         { status: 400 },
//       );
//     }
//     const appointment = await prisma.appointment.findUnique({
//       where: {
//         id: appointmentId,
//       },
//       select: {
//         doctorId: true,
//         clinicId: true,
//         patientId: true,
//         clinic: {
//           select: {
//             id: true,
//             clinicName: true,
//             razorpayAccountId: true,
//             razorpayAccountStatus: true,
//           },
//         },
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

//     if (!appointment.clinic) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Clinic not found",
//         },
//         { status: 404 },
//       );
//     }

//     if (!appointment.clinic.razorpayAccountId) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Clinic Razorpay Linked Account is not configured",
//         },
//         { status: 400 },
//       );
//     }
//     const paymentAmount = Number(paidAmount);

//     if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid payment amount",
//         },
//         { status: 400 },
//       );
//     }

//     const platformAmount = 5;
//     const clinicAmount = paymentAmount - platformAmount;

//     if (clinicAmount <= 0) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Payment amount must be greater than platform fee",
//         },
//         { status: 400 },
//       );
//     }

//     const amountInPaise = Math.round(paymentAmount * 100);
//     const clinicAmountInPaise = Math.round(clinicAmount * 100);

//     const order = await razorpay.orders.create({
//       amount: amountInPaise,
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//       transfers: [
//         {
//           account: appointment.clinic.razorpayAccountId,
//           amount: clinicAmountInPaise,
//           currency: "INR",
//         },
//       ],
//     });

//     console.log("Razorpay Order:", order);

//     const payment = await prisma.payment.create({
//       data: {
//         appointmentId,
//         consultationId,
//         doctorId: appointment.doctorId,
//         clinicId: appointment.clinicId,
//         patientId: appointment.patientId,
//         paidAmount: paymentAmount,
//         extraFee: Number(extraFee ?? 0),
//         totalAmount: Number(totalAmount ?? paymentAmount),
//         paymentMethod: "ONLINE",
//         status: "PARTIAL",
//         transactionStatus: "CREATED",
//         orderId: order.id,
//         paymentId: null,
//         signature: null,
//         platformAmount,
//         clinicAmount,
//         transferStatus: "CREATED",
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       id: order.id,
//       amount: order.amount,
//       amountInRupees: Number(order.amount) / 100,
//       currency: order.currency,
//       paymentId: payment.id,
//       split: {
//         totalAmount: paymentAmount,
//         platformAmount,
//         clinicAmount,
//       },
//     });
//   } catch (error) {
//     console.error("Razorpay order creation error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message:
//           error instanceof Error
//             ? error.message
//             : "Unable to create payment order",
//       },
//       { status: 500 },
//     );
//   }
// }

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // console.log("-----------", razorpay);

    const { appointmentId, consultationId, paidAmount, extraFee, totalAmount } =
      body;

    if (!appointmentId || !consultationId) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing payment information",
        },
        { status: 400 },
      );
    }

    const appointment = await prisma.appointment.findUnique({
      where: {
        id: appointmentId,
      },
      select: {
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

    const amountInPaise = Math.round(Number(paidAmount) * 100);

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    const payment = await prisma.payment.create({
      data: {
        appointmentId,
        consultationId,
        doctorId: appointment!.doctorId,
        clinicId: appointment!.clinicId,
        patientId: appointment!.patientId,
        paidAmount: Number(paidAmount),
        extraFee: Number(extraFee ?? 0),
        totalAmount: Number(totalAmount ?? paidAmount),
        paymentMethod: "ONLINE",
        status: "FULL",
        transactionStatus: "CREATED",
        orderId: order.id,
        paymentId: null,
        signature: null,
      },
    });

    return NextResponse.json({
      success: true,
      id: order.id,
      amount: order.amount,
      amountInRupees: Number(order.amount) / 100,
      currency: order.currency,
      paymentId: payment.id,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to create payment order",
      },
      {
        status: 500,
      },
    );
  }
}
