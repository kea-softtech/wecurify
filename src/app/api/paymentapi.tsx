import { CashPayload } from "@/src/component/interfaces/wecurify";
//import { PaymentStatus } from "@/src/generated/prisma/enums";
import apiRequest from "@/src/lib/apirequest";

export async function createPaymentOrder(data: {
  appointmentId: string;
  consultationId: string;
  paidAmount: number;
  extraFee: number;
  totalAmount: number;
}) {
  const response = await fetch("/api/payment/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Unable to create payment order");
  }

  return response.json();
}
export type PaymentStatus = "FULL" | "PARTIAL";

export type TransactionStatus = "SUCCESS" | "FAILED" | "CANCELLED";

export interface VerifyPaymentPayload {
  paymentMethod: "CASH" | "ONLINE";
  appointmentId: string;
  consultationId: string;
  paidAmount: number;
  extraFee: number;
  totalAmount: number;
  status?: PaymentStatus;
  transactionStatus?: TransactionStatus;
  razorpay_order_id?: string | null;
  razorpay_payment_id?: string | null;
  razorpay_signature?: string | null;
}
export interface PaymentReport {
  label: string;
  amount: number;
}

interface PaymentReportResponse {
  data: PaymentReport[];
}

export const verifyPayment = async (payload: VerifyPaymentPayload) => {
  const response = await fetch("/api/payment/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || "Payment verification failed");
  }

  return data;
};

export const insertCashPayment = async (data: CashPayload) => {
  apiRequest("Payment", "POST", data);
};

export const getPaymentReport = async ({
  doctorId,
  year,
  type,
  month,
}: {
  doctorId: string;
  year: number;
  type: "monthly" | "yearly";
  month?: number;
}): Promise<PaymentReport[]> => {
  const params = new URLSearchParams({
    doctorId,
    year: String(year),
    type,
  });

  if (month) {
    params.append("month", String(month));
  }

  const response = await fetch(
    `/api/payment/report?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch payment report");
  }

  const result: PaymentReportResponse = await response.json();

  return result.data;
};