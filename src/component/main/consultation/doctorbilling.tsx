"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Button,
  HStack,
  SimpleGrid,
  Spinner,
  Text,
} from "@chakra-ui/react";

import { loadRazorpay } from "@/src/lib/razorpay";
import { BillingInvoice, getBillingInvoices } from "@/src/app/api/billingapi";

export default function BillingPage({ doctorId }: { doctorId: string }) {
  const [invoices, setInvoices] = useState<BillingInvoice[]>([]);

  const [loading, setLoading] = useState(true);

  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const fetchInvoices = async () => {
    try {
      setLoading(true);

      const result = await getBillingInvoices(doctorId);

      setInvoices(result);
    } catch (error) {
      console.error("Failed to fetch invoices:", error);

      setInvoices([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!doctorId) return;

    fetchInvoices();
  }, [doctorId]);

  const handlePayInvoice = async (invoice: BillingInvoice) => {
    try {
      setPayingInvoiceId(invoice.id);

      const razorpayLoaded = await loadRazorpay();

      if (!razorpayLoaded) {
        throw new Error("Unable to load Razorpay");
      }

      const orderResponse = await fetch(
        "/api/prescription/billing/payment/order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            invoiceId: invoice.id,
          }),
        },
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(orderData.message || "Unable to create payment order");
      }

      const options = {
        key: orderData.keyId,

        amount: orderData.amount,

        currency: orderData.currency,

        name: "WeCurify",

        description: `Invoice ${invoice.invoiceNumber}`,

        order_id: orderData.orderId,

        handler: async (response: any) => {
          try {
            const verifyResponse = await fetch(
              "/api/prescription/billing/payment/verify",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  invoiceId: invoice.id,

                  paymentId: orderData.paymentId,

                  razorpay_order_id: response.razorpay_order_id,

                  razorpay_payment_id: response.razorpay_payment_id,

                  razorpay_signature: response.razorpay_signature,
                }),
              },
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message || "Payment verification failed",
              );
            }

            await fetchInvoices();
          } catch (error) {
            console.error("Payment verification error:", error);
          }
        },

        modal: {
          ondismiss: () => {
            setPayingInvoiceId(null);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error("Billing payment error:", error);
    } finally {
      setPayingInvoiceId(null);
    }
  };

  return (
    <Box>
      {loading ? (
        <HStack>
          <Spinner />
          <Text>Loading invoices...</Text>
        </HStack>
      ) : invoices.length === 0 ? (
        <Box
          border="1px solid"
          borderColor="gray.200"
          borderRadius="md"
          p={6}
          textAlign="center"
        >
          <Text color="gray.500">No billing invoices found.</Text>
        </Box>
      ) : (
        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
          }}
          spacing={4}
        >
          {invoices.map((invoice) => (
            <Box
              key={invoice.id}
              border="1px solid"
              borderColor="gray.200"
              borderRadius="md"
              p={5}
            >
              <Text fontWeight="bold" fontSize="lg">
                {invoice.invoiceNumber}
              </Text>

              <Text color="gray.500" mt={1}>
                {new Date(invoice.billingMonth).toLocaleDateString("en-IN", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </Text>

              <Box mt={4}>
                <Text>
                  PDF Count: <strong>{invoice.totalPdfCount}</strong>
                </Text>

                <Text>Amount: ₹{Number(invoice.totalAmount).toFixed(2)}</Text>

                <Text>
                  Due:{" "}
                  {invoice.dueDate
                    ? new Date(invoice.dueDate).toLocaleDateString("en-IN")
                    : "Not specified"}
                </Text>

                <Text mt={2}>
                  Status: <strong>{invoice.status}</strong>
                </Text>
              </Box>

              {invoice.status === "PENDING" && (
                <Button
                  mt={4}
                  width="100%"
                  colorScheme="blue"
                  onClick={() => handlePayInvoice(invoice)}
                  isLoading={payingInvoiceId === invoice.id}
                >
                  Pay Now
                </Button>
              )}

              {invoice.status === "PAID" && (
                <Text mt={4} fontWeight="semibold">
                  Paid
                </Text>
              )}
            </Box>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}
