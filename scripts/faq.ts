import { PrismaClient } from "@prisma/client";
import { Decimal } from "@prisma/client/runtime/library";
import fs from "fs";
import path from "path";
const prisma = new PrismaClient();

const BATCH_SIZE = 1000;

const filePath = path.join(__dirname, "faq.json");

async function run() {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    console.log(` Total faq records: ${data.length}`);

    for (let i = 0; i < data.length; i += BATCH_SIZE) {
      const chunk = data.slice(i, i + BATCH_SIZE);

      const transformed = chunk.map((doc: any) => ({
        question: doc.question,
        answer: doc.answer,
        created: new Date(),
        modified: safeDate(doc.modified),
      }));

      await prisma.fAQ.createMany({
        data: transformed,
        skipDuplicates: true,
      });

      console.log(` Inserted batch ${i / BATCH_SIZE + 1}`);
    }

    console.log("  Bulk import completed successfully");
  } catch (err) {
    console.error("   Import failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}

run();

function safeDecimal(value: any): Decimal | null {
  if (value === undefined || value === null || value === "") return null;
  return new Decimal(value);
}

function safeDate(value: any): Date | null {
  if (!value || value === "0000-00-00 00:00:00") return null;
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
}
