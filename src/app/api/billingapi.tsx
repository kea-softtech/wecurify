import { BASE_URL } from "@/src/lib/apirequest";

export interface BillingInvoice {
  id: string;
  invoiceNumber: string;

  doctorId: string;
  clinicId: string;

  billingMonth: string;

  totalPdfCount: number;

  subtotal: string | number;
  taxAmount: string | number;
  totalAmount: string | number;

  status: "PENDING" | "PAID" | "OVERDUE" | "CANCELLED";

  dueDate: string;
  paidAt?: string | null;

  createdAt: string;
  updatedAt: string;
}

export async function getBillingInvoices(
  doctorId: string,
): Promise<BillingInvoice[]> {
  const response = await fetch(
    `${BASE_URL}/prescription/billing/invoices?doctorId=${encodeURIComponent(
      doctorId,
    )}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch billing invoices");
  }

  return data.invoices ?? [];
}
