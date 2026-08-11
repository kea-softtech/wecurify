// import { NextRequest, NextResponse } from "next/server";
// import Razorpay from "razorpay";

// const razorpay = new Razorpay({
//   key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
//   key_secret: process.env.RAZORPAY_KEY_SECRET!,
// });

// export async function POST(req: NextRequest) {
//   try {
//     const {   } = await req.json();

//     const order = await razorpay.orders.create({
//        : Number( ) * 100,
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//     });

//     console.log("order---19-----", order);
//     return NextResponse.json(order);
//   } catch (err) {
//     console.log(err);

//     return NextResponse.json({ success: false }, { status: 500 });
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { prisma } from "@/src/lib/dbconnection";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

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
    //  console.log("---------73", appointment);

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

    // console.log("----------------91", order);

    //console.log("Razorpay order:", order);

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

    //  console.log("Payment CREATED:", payment.id);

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
