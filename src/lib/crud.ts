import { prisma } from "@/src/lib/dbconnection";
// const prisma = new PrismaClient();
type ModelName = keyof typeof prisma;

export const crud = {
  // CREATE
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async create<T extends ModelName>(model: T, data: any) {
    console.log("ALL PRISMA KEYS:");
    console.log(Object.keys(prisma));

    console.log("CRUD MODEL:", model);
    console.log("PRISMA MODEL EXISTS:", prisma[model]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma[model] as any).create({ data });
  },

  // READ (findUnique or findMany)
  async read<T extends ModelName>(
    model: T,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    where?: any,
    many: boolean = false,
    // include?: any
  ) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (many) return (prisma[model] as any).findMany({ where });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma[model] as any).findUnique({ where });
  },

  // UPDATE (partial or multiple fields)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async update<T extends ModelName>(model: T, where: any, data: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma[model] as any).update({ where, data: data as any });
  },

  // UPDATE MANY
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async updateMany<T extends ModelName>(model: T, where: any, data: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma[model] as any).updateMany({ where, data: data as any });
  },

  // DELETE
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async remove<T extends ModelName>(model: T, where: any) {
    // Check if record exists before deleting
    const existing = await (prisma[model] as any).findUnique({ where });
    if (!existing) {
      throw new Error("Record not found");
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma[model] as any).delete({ where });
  },
};
