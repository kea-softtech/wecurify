import { prisma } from "@/src/lib/dbconnection";
import { publicDoctorFields } from "./public-fields";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const doctors = await prisma.doctors.findMany({
      where: { role: "DOCTOR" },
      select: publicDoctorFields,
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ data: doctors });
  } catch (error) {
    console.error("Failed to fetch public doctors:", error);
    return NextResponse.json(
      { error: "Failed to fetch doctors" },
      { status: 500 },
    );
  }
}
