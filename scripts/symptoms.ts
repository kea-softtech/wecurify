import { PrismaClient } from "@prisma/client";
import path from "path";
import fs from "fs";
import cuid from "cuid";

const prisma = new PrismaClient();

const filPath = path.join(__dirname, "symptoms.json");
const BATCH_SIZE = 1000;
async function run() {
  try {
    const raw = fs.readFileSync(filPath, "utf-8");
    const data = JSON.parse(raw);

    for (let i = 0; i < data.length; i += BATCH_SIZE) {
      const chunk = data.slice(i, i + BATCH_SIZE);
      const transformed = chunk.map((doc: any) => ({
        id: cuid(),
        name: doc.name?.trim(),
      }));

      await prisma.symptom.createMany({
        data: transformed,
        skipDuplicates: true,
      });
    }
  } catch (err) {
    console.error("   Import failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}
run();
