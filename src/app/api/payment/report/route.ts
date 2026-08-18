import { prisma } from "@/src/lib/dbconnection";
import { NextRequest, NextResponse } from "next/server";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;

    const doctorId = params.get("doctorId");
    const year = Number(params.get("year"));
    const month = Number(params.get("month"));
    const type = params.get("type");

    if (!doctorId || !year || !type) {
      return NextResponse.json(
        { message: "Missing required parameters" },
        { status: 400 },
      );
    }

    const startDate =
      type === "monthly"
        ? new Date(year, month - 1, 1)
        : new Date(year, 0, 1);

    const endDate =
      type === "monthly"
        ? new Date(year, month, 1)
        : new Date(year + 1, 0, 1);

    const payments = await prisma.payment.findMany({
      where: {
        doctorId,
        transactionStatus: "SUCCESS",

        createAt: {
          gte: startDate,
          lt: endDate,
        },
      },

      select: {
        totalAmount: true,
        createAt: true,
      },

      orderBy: {
        createAt: "asc",
      },
    });

    // Monthly report
    if (type === "monthly") {
      const days = new Date(year, month, 0).getDate();

      const data = Array.from({ length: days }, (_, index) => ({
        label: String(index + 1),
        amount: 0,
      }));

      payments.forEach(({ createAt, totalAmount }) => {
        const day = createAt.getDate();

        data[day - 1].amount += Number(totalAmount ?? 0);
      });

      return NextResponse.json({ data });
    }

    // Yearly report
    if (type === "yearly") {
      const data = MONTHS.map((month) => ({
        label: month,
        amount: 0,
      }));

      payments.forEach(({ createAt, totalAmount }) => {
        const monthIndex = createAt.getMonth();

        data[monthIndex].amount += Number(totalAmount ?? 0);
      });

      return NextResponse.json({ data });
    }

    return NextResponse.json(
      { message: "Invalid report type" },
      { status: 400 },
    );
  } catch (error) {
    console.error("Payment report error:", error);

    return NextResponse.json(
      { message: "Failed to fetch payment report" },
      { status: 500 },
    );
  }
}