import { CashPayload } from "@/src/component/interfaces/wecurify";
import apiRequest from "@/src/lib/apirequest";

export const createPaymentOrder = async (amount: number) => {
  const response = await fetch("/api/payment/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create payment order");
  }

  return response.json();
};
export interface VerifyPaymentPayload {
  paymentMethod: "CASH" | "ONLINE";

  appointmentId: string;
  consultationId: string;

  paidAmount: number;
  extraFee: number;
  totalAmount: number;

  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
}
export const verifyPayment = async (payload: VerifyPaymentPayload) => {
  const response = await fetch("/api/payment/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Payment verification failed");
  }

  return response.json();
};

export const insertCashPayment = async (data: CashPayload) => {
  apiRequest("Payment", "POST", data);
};
