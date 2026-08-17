import { prisma } from "@/src/lib/dbconnection";
import { NextResponse } from "next/server";

import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: Request) {
  try {
    const { invoiceId } = await req.json();

    if (!invoiceId) {
      return NextResponse.json(
        {
          success: false,
          message: "Invoice ID is required",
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

    if (invoice.status === "PAID" || invoice.status === "CANCELLED") {
      return NextResponse.json(
        {
          success: false,
          message: "Invoice cannot be paid",
        },
        { status: 400 },
      );
    }

    const amountInPaise = Math.round(Number(invoice.totalAmount) * 100);

    if (amountInPaise <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid invoice amount",
        },
        { status: 400 },
      );
    }
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: invoice.invoiceNumber,
    });

    const billingPayment = await prisma.billingPayment.create({
      data: {
        invoiceId: invoice.id,
        amount: invoice.totalAmount,
        razorpayOrderId: order.id,
        status: "CREATED",
      },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: amountInPaise,
      currency: "INR",
      keyId: process.env.RAZORPAY_KEY_ID,
      paymentId: billingPayment.id,
    });
  } catch (error) {
    console.error("Billing Razorpay order error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create payment order",
      },
      { status: 500 },
    );
  }
}
