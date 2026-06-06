import fs from "fs";
import path from "path";
import cuid from "cuid";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const filePath = path.join(__dirname, "specializations_master.json");

async function run() {
  const raw = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(raw);

  const transformed = data.map((doc: any) => ({
    id: cuid(),
    specialization: doc.specialization,
  }));

  await prisma.specialization.createMany({
    data: transformed,
    skipDuplicates: true,
  });

  console.log("Specializations imported successfully");
  await prisma.$disconnect();
}

run().catch((e) => {
  console.error(e);
  prisma.$disconnect();
});
