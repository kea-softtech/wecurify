"use client";

import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { createPaymentOrder, verifyPayment } from "@/src/app/api/paymentapi";

interface PaymentProps {
  appointmentId: string;
  consultationId: string;
  paidAmount: number;
  extraFee: number;
  totalAmount: number;
  onSuccess?: () => void;
}

export default function usePayment() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const loadRazorpay = () => {
    return new Promise<boolean>((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const onlinePayment = async ({
    appointmentId,
    consultationId,
    paidAmount,
    extraFee,
    totalAmount,
    onSuccess,
  }: PaymentProps) => {
    try {
      setLoading(true);

      const loaded = await loadRazorpay();

      if (!loaded) {
        toast({
          title: "Unable to load Razorpay",
          status: "error",
        });
        return;
      }

      const order = await createPaymentOrder(paidAmount);

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        name: "WeCurify",
        description: "Consultation Payment",

        handler: async (response: any) => {
          try {
            await verifyPayment({
              paymentMethod: "ONLINE",

              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,

              appointmentId,
              consultationId,

              paidAmount,
              extraFee,
              totalAmount,
            });

            toast({
              title: "Payment Successful",
              status: "success",
              position: "top-right",
            });

            onSuccess?.();
          } catch (err) {
            console.error(err);

            toast({
              title: "Payment verification failed",
              status: "error",
            });
          }
        },

        theme: {
          color: "#3182CE",
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);

      toast({
        title: "Payment Failed",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    onlinePayment,
    loading,
  };
}
