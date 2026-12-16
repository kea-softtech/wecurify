import { prisma } from "@/src/lib/dbconnection";
import { publicDoctorFields } from "../public-fields";
import { NextResponse } from "next/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const doctor = await prisma.doctors.findFirst({
      where: { id, role: "DOCTOR" },
      select: publicDoctorFields,
    });

    if (!doctor) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
    }

    return NextResponse.json({ data: doctor });
  } catch (error) {
    console.error("Failed to fetch public doctor:", error);
    return NextResponse.json(
      { error: "Failed to fetch doctor" },
      { status: 500 },
    );
  }
}
