import { NextResponse } from "next/server";

import { prisma } from "@/src/lib/dbconnection";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      invoiceId,
      paymentId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    if (
      !invoiceId ||
      !paymentId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing payment information",
        },
        { status: 400 },
      );
    }

    const invoice = await prisma.billingInvoice.findUnique({
      where: {
        id: invoiceId,
      },
    });

    if (!invoice) {
      return NextResponse.json(
        {
          success: false,
          message: "Invoice not found",
        },
        { status: 404 },
      );
    }

    const payment = await prisma.billingPayment.findUnique({
      where: {
        id: paymentId,
      },
    });

    if (!payment) {
      return NextResponse.json(
        {
          success: false,
          message: "Billing payment not found",
        },
        { status: 404 },
      );
    }

    if (payment.invoiceId !== invoice.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment does not belong to invoice",
        },
        { status: 400 },
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      await prisma.billingPayment.update({
        where: {
          id: payment.id,
        },

        data: {
          status: "FAILED",
        },
      });

      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment signature",
        },
        { status: 400 },
      );
    }

    if (payment.razorpayOrderId !== razorpay_order_id) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment order mismatch",
        },
        { status: 400 },
      );
    }

    await prisma.billingPayment.update({
      where: {
        id: payment.id,
      },

      data: {
        razorpayPaymentId: razorpay_payment_id,

        razorpaySignature: razorpay_signature,

        status: "SUCCESS",
      },
    });

    await prisma.billingInvoice.update({
      where: {
        id: invoice.id,
      },

      data: {
        status: "PAID",

        paidAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,

      message: "Billing payment successful",
    });
  } catch (error) {
    console.error("Billing payment verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Payment verification failed",
      },
      { status: 500 },
    );
  }
}
