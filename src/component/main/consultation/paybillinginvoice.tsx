"use client";
import { loadRazorpay } from "@/src/lib/razorpay";
export async function payBillingInvoice(invoiceId: string) {
  const loaded = await loadRazorpay();

  if (!loaded) {
    throw new Error("Unable to load Razorpay");
  }

  const orderResponse = await fetch("/api/billing/payment/order", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      invoiceId,
    }),
  });

  const orderData = await orderResponse.json();

  if (!orderResponse.ok || !orderData.success) {
    throw new Error(orderData.message || "Unable to create payment");
  }

  return new Promise<void>((resolve, reject) => {
    const options = {
      key: orderData.keyId,

      amount: orderData.amount,

      currency: orderData.currency,

      name: "Your Organization Name",

      description: "Prescription PDF Usage Billing",

      order_id: orderData.orderId,

      handler: async function (response: any) {
        try {
          const verifyResponse = await fetch("/api/billing/payment/verify", {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              invoiceId,

              paymentId: orderData.paymentId,

              razorpay_order_id: response.razorpay_order_id,

              razorpay_payment_id: response.razorpay_payment_id,

              razorpay_signature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyResponse.json();

          if (!verifyResponse.ok || !verifyData.success) {
            throw new Error(
              verifyData.message || "Payment verification failed",
            );
          }

          resolve();
        } catch (error) {
          reject(error);
        }
      },

      modal: {
        ondismiss: function () {
          reject(new Error("Payment cancelled"));
        },
      },
    };

    const razorpay = new window.Razorpay(options);

    razorpay.open();
  });
}
