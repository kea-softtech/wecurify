import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const db = await prisma.$queryRawUnsafe("SELECT DATABASE() AS db");
  console.log("Database:", db);

  const tables = await prisma.$queryRawUnsafe("SHOW TABLES");
  console.log("Tables:", tables);

  const count = await prisma.accessModules.count();
  console.log("Count:", count);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });