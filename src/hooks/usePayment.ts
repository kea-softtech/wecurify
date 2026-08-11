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

type PaymentTransactionStatus = "SUCCESS" | "FAILED" | "CANCELLED";

export default function usePayment({
  appointmentId,
  consultationId,
  paidAmount,
  extraFee,
  totalAmount,
}: PaymentProps) {
  console.log(appointmentId, consultationId, paidAmount, extraFee, totalAmount);
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const loadRazorpay = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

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
          description: "Please check your internet connection and try again.",
          status: "error",
          position: "top-right",
        });

        return;
      }

      const order = await createPaymentOrder({
        appointmentId,
        consultationId,
        paidAmount,
        extraFee,
        totalAmount,
      });

      let paymentCompleted = false;
      let paymentFailed = false;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,

        amount: order.amount,
        currency: order.currency,
        order_id: order.id,

        name: "WeCurify",
        description: "Consultation Payment",

        handler: async (response: any) => {
          try {
            paymentCompleted = true;

            const result = await verifyPayment({
              paymentMethod: "ONLINE",
              transactionStatus: "SUCCESS",
              razorpay_order_id: response?.razorpay_order_id ?? order.id,
              razorpay_payment_id: response?.razorpay_payment_id ?? null,
              razorpay_signature: response?.razorpay_signature ?? null,
              appointmentId,
              consultationId,
              paidAmount,
              extraFee,
              totalAmount,
            });

            toast({
              title: "Payment Successful",
              description: "Your payment has been completed successfully.",
              status: "success",
              position: "top-right",
            });

            onSuccess?.();
          } catch (error) {
            console.error("Payment verification failed:", error);

            toast({
              title: "Payment Verification Failed",
              description:
                "Payment was completed but verification failed. Please contact support if the amount was deducted.",
              status: "error",
              position: "top-right",
            });
          }
        },

        modal: {
          ondismiss: async () => {
            if (paymentCompleted || paymentFailed) {
              return;
            }

            try {
              await verifyPayment({
                paymentMethod: "ONLINE",
                transactionStatus: "CANCELLED",
                razorpay_order_id: order.id,
                razorpay_payment_id: null,
                razorpay_signature: null,
                appointmentId,
                consultationId,
                paidAmount,
                extraFee,
                totalAmount,
              });

              toast({
                title: "Payment Cancelled",
                description: "You cancelled the payment.",
                status: "warning",
                position: "top-right",
              });
            } catch (error) {
              console.error("Failed to record cancelled payment:", error);
            }
          },
        },
        theme: {
          color: "#3182CE",
        },
      };

      const razorpay = new (window as any).Razorpay(options);

      razorpay.on("payment.failed", async (response: any) => {
        paymentFailed = true;
        const razorpayError = response?.error;
        const orderId = razorpayError?.metadata?.order_id ?? order.id ?? null;
        const paymentId = razorpayError?.metadata?.payment_id ?? null;
        const description = razorpayError?.description ?? "Payment failed";

        try {
          await verifyPayment({
            paymentMethod: "ONLINE",
            transactionStatus: "FAILED",
            razorpay_order_id: orderId,
            razorpay_payment_id: paymentId,
            razorpay_signature: null,
            appointmentId,
            consultationId,
            paidAmount,
            extraFee,
            totalAmount,
          });

          toast({
            title: "Payment Failed",
            description,
            status: "error",
            position: "top-right",
          });
        } catch (error) {
          console.error("Failed to record failed payment:", error);

          toast({
            title: "Payment Failed",
            description,
            status: "error",
            position: "top-right",
          });
        }
      });

      razorpay.open();
    } catch (error) {
      console.error("Online payment error:", error);

      toast({
        title: "Payment Failed",
        description:
          error instanceof Error ? error.message : "Unable to process payment.",
        status: "error",
        position: "top-right",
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
