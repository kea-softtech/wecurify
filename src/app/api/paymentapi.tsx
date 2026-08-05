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

export const verifyPayment = async (payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  appointmentId: string;
  consultationId: string;
  paidAmount: number;
  extraFee: number;
  totalAmount: number;
}) => {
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
