import { prisma } from "@/src/lib/dbconnection";
import { getBillingMonth } from "@/src/lib/prescriptionhelper";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const doctorId = searchParams.get("doctorId");

    if (!doctorId) {
      return NextResponse.json(
        {
          success: false,
          message: "Doctor ID is required",
        },
        { status: 400 },
      );
    }

    const billingMonth = getBillingMonth();

    const usages = await prisma.pdfUsage.findMany({
      where: {
        doctorId,
        billingMonth,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const pdfCount = usages.length;

    const amount = usages.reduce(
      (total, usage) => total + Number(usage.amount),
      0,
    );

    return NextResponse.json({
      success: true,
      month: billingMonth,
      pdfCount,
      amount,
      currency: "INR",
      usages,
    });
  } catch (error) {
    console.error("Billing usage error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch billing usage",
      },
      { status: 500 },
    );
  }
}
