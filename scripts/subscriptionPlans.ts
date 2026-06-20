import fs from "fs";
import path from "path";
import cuid from "cuid";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const filePath = path.join(__dirname, "subscriptionPlans.json");

async function run() {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    console.log(`Total subscription plans: ${data.length}`);

    const transformed = data.map((doc: any) => ({
      id: cuid(),
      name: doc.name,
      amount: Number(doc.amount),
      frequency: doc.frequency ? Number(doc.frequency) : null,
      status: Boolean(doc.status),
      features: Array.isArray(doc.features)
        ? doc.features.join(", ")
        : doc.features,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    await prisma.subscriptionplans.createMany({
      data: transformed,
      skipDuplicates: true,
    });

    console.log(" Subscription plans import completed successfully");
  } catch (err) {
    console.error("Import failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}

run();
