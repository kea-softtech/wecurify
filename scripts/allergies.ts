import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import cuid from "cuid";

const prisma = new PrismaClient();

const filePath = path.join(__dirname, "allergies.json");
const BATCH_SIZE = 1000;

async function run() {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    console.log(`Total records: ${data.length}`);

    for (let i = 0; i < data.length; i += BATCH_SIZE) {
      const chunk = data.slice(i, i + BATCH_SIZE);

      const transformed = chunk.map((doc: { allergy: string; }) => ({
        id: cuid(),
        allergy: doc.allergy?.trim(),
      }));

      await prisma.allergy.createMany({
        data: transformed,
        skipDuplicates: true,
      });

      console.log(` Inserted batch ${i / BATCH_SIZE + 1}`);
    }

<<<<<<< ours
  } catch (err) {
    return err;
=======
    console.log(" Allergy import completed");
  } catch (err) {
    console.error(" Import failed:", err);
>>>>>>> theirs
  } finally {
    await prisma.$disconnect();
  }
}

run();
