import { prisma } from "@/src/lib/dbconnection";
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
          invoices: [],
        },
        { status: 400 },
      );
    }

    const invoices = await prisma.billingInvoice.findMany({
      where: {
        doctorId,
      },
      orderBy: {
        billingMonth: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      invoices,
    });
  } catch (error) {
    console.error("Fetch billing invoices error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch billing invoices",
        invoices: [],
      },
      { status: 500 },
    );
  }
}
