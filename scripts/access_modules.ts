import { PrismaClient } from "@prisma/client";
import cuid from "cuid";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

const filePath = path.join(__dirname, "access_modules.json");
const BATCH_SIZE = 1000;

async function run() {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    console.log(`Total records: ${data.length}`);

    for (let i = 0; i < data.length; i += BATCH_SIZE) {
      const chunk = data.slice(i, i + BATCH_SIZE);

      const transformed = chunk.map((doc: { moduleName: string }) => ({
        id: cuid(),
        moduleName: doc.moduleName?.trim(),
      }));

      await prisma.accessModule.createMany({
        data: transformed,
        skipDuplicates: true,
      });

      console.log(`Inserted batch ${i / BATCH_SIZE + 1}`);
    }
  } catch (err) {
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

run();
