import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import cuid from "cuid";

const prisma = new PrismaClient();

const filePath = path.join(__dirname, "medicines.json");
const BATCH_SIZE = 1000;

async function run() {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    console.log(`    Total records: ${data.length}`);

    for (let i = 0; i < data.length; i += BATCH_SIZE) {
      const chunk = data.slice(i, i + BATCH_SIZE);

      const transformed = chunk
        .map((doc: any) => {
          const name = doc.medicineName?.trim();

          if (!name) return null; //    skip invalid

          return {
            id: cuid(),
            medicineName: name,
          };
        })
        .filter(Boolean); //      remove nulls;

      await prisma.medicine.createMany({
        data: transformed,
        skipDuplicates: true,
      });

      console.log(`     Inserted batch ${i / BATCH_SIZE + 1}`);
    }

    console.log("  Medicine import completed");
  } catch (err) {
    console.error("   Import failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}

run();
