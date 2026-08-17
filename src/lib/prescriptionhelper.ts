import "server-only";

import { prisma } from "./dbconnection";

export function getBillingMonth(date = new Date()) {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1, 0, 0, 0, 0),
  );
}

export function getNextBillingMonth(date: Date) {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1, 0, 0, 0, 0),
  );
}

export function getBillingMonthLabel(date: Date) {
  return date.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function generateMonthlyInvoice(
  doctorId: string,
  billingMonth: Date,
) {
  const existingInvoice = await prisma.billingInvoice.findUnique({
    where: {
      doctorId_billingMonth: {
        doctorId,
        billingMonth,
      },
    },
  });

  if (existingInvoice) {
    return existingInvoice;
  }

  const usages = await prisma.pdfUsage.findMany({
    where: {
      doctorId,
      billingMonth,
    },
  });

  // console.log("=================================");
  // console.log("generateMonthlyInvoice");
  // console.log("doctorId:", doctorId);
  // console.log("billingMonth:", billingMonth.toISOString());
  // console.log("usages found:", usages.length);
  // console.log("usages:", usages);
  // console.log("=================================");
  if (usages.length === 0) {
    return null;
  }

  const subtotal = usages.reduce(
    (total, usage) => total + Number(usage.amount),
    0,
  );

  const taxAmount = 0;

  const totalAmount = subtotal + taxAmount;

  const clinicId = usages[0].clinicId;

  const year = billingMonth.getUTCFullYear();

  const month = String(billingMonth.getUTCMonth() + 1).padStart(2, "0");

  const prefix = `INV-${year}-${month}-`;

  const lastInvoice = await prisma.billingInvoice.findFirst({
    where: {
      invoiceNumber: {
        startsWith: prefix,
      },
    },
    orderBy: {
      invoiceNumber: "desc",
    },
    select: {
      invoiceNumber: true,
    },
  });

  let nextNumber = 1;

  if (lastInvoice) {
    const lastNumber = Number(lastInvoice.invoiceNumber.replace(prefix, ""));

    nextNumber = lastNumber + 1;
  }

  const invoiceNumber = `${prefix}${String(nextNumber).padStart(4, "0")}`;
  const dueDate = new Date(getNextBillingMonth(billingMonth));

  dueDate.setUTCDate(7);

  const invoice = await prisma.billingInvoice.create({
    data: {
      doctorId,
      clinicId,
      invoiceNumber,
      billingMonth,
      totalPdfCount: usages.length,
      subtotal,
      taxAmount,
      totalAmount,
      status: "PENDING",
      dueDate,
    },
  });

  return invoice;
}

export async function generateAllMonthlyInvoices(billingMonth: Date) {
  const usages = await prisma.pdfUsage.findMany({
    where: {
      billingMonth,
    },
    select: {
      id: true,
      doctorId: true,
      amount: true,
      billingMonth: true,
    },
  });

  // console.log("USAGES FOUND:", usages.length);

  // console.log(
  //   "USAGES:",
  //   usages.map((usage) => ({
  //     id: usage.id,
  //     doctorId: usage.doctorId,
  //     amount: usage.amount.toString(),
  //     billingMonth: usage.billingMonth.toISOString(),
  //   })),
  // );

  if (usages.length === 0) {
    console.log("NO USAGES FOUND FOR THIS BILLING MONTH");

    return [];
  }

  const doctorIds = [...new Set(usages.map((usage) => usage.doctorId))];

  //console.log("DOCTORS:", doctorIds);

  const results = [];

  for (const doctorId of doctorIds) {
    //  console.log("Generating invoice for doctor:", doctorId);

    const invoice = await generateMonthlyInvoice(doctorId, billingMonth);

    //console.log("Generated invoice:", invoice);

    if (invoice) {
      results.push(invoice);
    }
  }

  //console.log("TOTAL INVOICES:", results.length);

  return results;
}
