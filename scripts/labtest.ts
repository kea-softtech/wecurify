import { Decimal } from "@prisma/client/runtime/library";
import fs from "fs";
import path from "path";
import cuid from "cuid";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const BATCH_SIZE = 1000;

// 👉 adjust path if needed
const filePath = path.join(__dirname, "labtests.json");

async function run() {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    console.log(`📦 Total records: ${data.length}`);

    for (let i = 0; i < data.length; i += BATCH_SIZE) {
      const chunk = data.slice(i, i + BATCH_SIZE);

      const transformed = chunk.map((doc: any) => ({
        // 🔑 If your Prisma schema has @default(cuid()), you can REMOVE this line
        id: cuid(),

        lab_test_id: safeInt(doc.lab_test_id),
        lab_id: safeInt(doc.lab_id),

        category: doc.category || null,
        test_name: doc.test_name,
        test_code: doc.test_code || null,

        test_method: doc.test_method || null,
        specimen_type: doc.specimen_type || null,

        test_price: safeDecimal(doc.test_price),
        actual_amount: safeDecimal(doc.actual_amount),
        increased_by_10: safeDecimal(doc.increased_by_10),

        age: doc.age || null,
        test_img: doc.test_img || null,
        about_test: doc.about_test || null,

        status: safeInt(doc.status),

        created: safeDate(doc.created),
        modified: safeDate(doc.modified),
      }));

      await prisma.labTest.createMany({
        data: transformed,
        skipDuplicates: true, // prevents crash on duplicates
      });

      console.log(`✅ Inserted batch ${i / BATCH_SIZE + 1}`);
    }

    console.log("🎉 Bulk import completed successfully");
  } catch (err) {
    console.error("❌ Import failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}

run();

// ----------------------
// 🧠 Helper functions
// ----------------------

function safeInt(value: any): number | null {
  if (value === undefined || value === null || value === "") return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}

function safeDecimal(value: any): Decimal | null {
  if (value === undefined || value === null || value === "") return null;
  return new Decimal(value);
}

function safeDate(value: any): Date | null {
  if (!value || value === "0000-00-00 00:00:00") return null;
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
}
