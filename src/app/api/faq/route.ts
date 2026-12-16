import { prisma } from "@/src/lib/dbconnection";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const faqs = await prisma.fAQ.findMany({
      select: {
        id: true,
        question: true,
        answer: true,
        created: true,
        modified: true,
      },
      orderBy: { id: "asc" },
    });

    return NextResponse.json({ data: faqs });
  } catch (error) {
    console.error("Failed to fetch FAQs:", error);
    return NextResponse.json(
      { error: "Failed to fetch FAQs" },
      { status: 500 },
    );
  }
}
