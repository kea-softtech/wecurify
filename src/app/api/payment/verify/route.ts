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

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/src/lib/dbconnection";

export async function POST(req: NextRequest) {
  let body: any = null;

  try {
    body = await req.json();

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
      transactionStatus,
    } = body;

    // console.log("Payment Verify Body:", body);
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

    if (paymentMethod === "ONLINE") {
      if (transactionStatus === "FAILED") {
        const payment = await prisma.payment.create({
          data: {
            appointmentId,
            consultationId,
            doctorId: appointment.doctorId,
            clinicId: appointment.clinicId,
            patientId: appointment.patientId,
            paidAmount: Number(paidAmount ?? 0),
            extraFee: Number(extraFee ?? 0),
            totalAmount: Number(totalAmount ?? 0),
            paymentMethod: "ONLINE",
            status: "PARTIAL",
            transactionStatus: "FAILED",
            orderId: razorpay_order_id ?? null,
            paymentId: razorpay_payment_id ?? null,
            signature: null,
          },
        });

        return NextResponse.json({
          success: true,
          message: "Failed payment recorded",
          payment,
        });
      }

      if (transactionStatus === "CANCELLED") {
        const payment = await prisma.payment.create({
          data: {
            appointmentId,
            consultationId,
            doctorId: appointment.doctorId,
            clinicId: appointment.clinicId,
            patientId: appointment.patientId,
            paidAmount: Number(paidAmount ?? 0),
            extraFee: Number(extraFee ?? 0),
            totalAmount: Number(totalAmount ?? 0),
            paymentMethod: "ONLINE",
            status: "PARTIAL",
            transactionStatus: "CANCELLED",
            orderId: razorpay_order_id ?? null,
            paymentId: razorpay_payment_id ?? null,
            signature: null,
          },
        });

        return NextResponse.json({
          success: true,
          message: "Payment cancellation recorded",
          payment,
        });
      }

      if (transactionStatus === "SUCCESS") {
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
          return NextResponse.json(
            {
              success: false,
              message: "Missing Razorpay payment details",
            },
            { status: 400 },
          );
        }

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

        const previousPayments = await prisma.payment.findMany({
          where: {
            consultationId,
            transactionStatus: "SUCCESS",
          },
          select: {
            paidAmount: true,
          },
        });

        const alreadyPaid = previousPayments.reduce(
          (sum, payment) => sum + Number(payment.paidAmount ?? 0),
          0,
        );

        const currentPaid = Number(paidAmount ?? 0);

        const totalPaid = alreadyPaid + currentPaid;

        const paymentStatus =
          totalPaid >= Number(totalAmount) ? "FULL" : "PARTIAL";

        const payment = await prisma.payment.create({
          data: {
            appointmentId,
            consultationId,
            doctorId: appointment.doctorId,
            clinicId: appointment.clinicId,
            patientId: appointment.patientId,
            paidAmount: currentPaid,
            extraFee: Number(extraFee ?? 0),
            totalAmount: Number(totalAmount ?? 0),
            paymentMethod: "ONLINE",
            status: paymentStatus,
            transactionStatus: "SUCCESS",
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
            signature: razorpay_signature,
          },
        });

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
          message: "Payment successful",
          payment,
        });
      }

      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment status",
        },
        { status: 400 },
      );
    }

    //cash payment
    if (paymentMethod === "CASH") {
      const previousPayments = await prisma.payment.findMany({
        where: {
          consultationId,
          transactionStatus: "SUCCESS",
        },
        select: {
          paidAmount: true,
        },
      });

      const alreadyPaid = previousPayments.reduce(
        (sum, payment) => sum + Number(payment.paidAmount ?? 0),
        0,
      );

      const currentPaid = Number(paidAmount ?? 0);

      const totalPaid = alreadyPaid + currentPaid;

      const paymentStatus =
        totalPaid >= Number(totalAmount) ? "FULL" : "PARTIAL";

      const payment = await prisma.payment.create({
        data: {
          appointmentId,
          consultationId,

          doctorId: appointment.doctorId,
          clinicId: appointment.clinicId,
          patientId: appointment.patientId,

          paidAmount: currentPaid,
          extraFee: Number(extraFee ?? 0),
          totalAmount: Number(totalAmount ?? 0),

          paymentMethod: "CASH",

          status: paymentStatus,

          transactionStatus: "SUCCESS",

          orderId: null,
          paymentId: null,
          signature: null,
        },
      });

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
        message: "Cash payment successful",
        payment,
      });
    }

    return NextResponse.json(
      {
        success: false,
        message: "Invalid payment method",
      },
      { status: 400 },
    );
  } catch (error) {
    console.error("Payment API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Payment failed",
      },
      { status: 500 },
    );
  }
}
