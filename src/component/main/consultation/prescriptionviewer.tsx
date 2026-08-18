"use client";

import { useState } from "react";
import { PDFViewer, pdf } from "@react-pdf/renderer";
import { Box, Button, Flex, Spinner, Text, useToast } from "@chakra-ui/react";

import type { Appointment } from "../../interfaces/summary";
import PrescriptionPDF from "./summary";

interface PrescriptionViewerProps {
  appointment: Appointment;
}

export default function PrescriptionViewer({
  appointment,
}: PrescriptionViewerProps) {
  const toast = useToast();

  const [downloading, setDownloading] = useState(false);
  const [printing, setPrinting] = useState(false);

  const handlePrint = async () => {
    try {
      setPrinting(true);

      const blob = await pdf(
        <PrescriptionPDF appointment={appointment} />,
      ).toBlob();

      const url = URL.createObjectURL(blob);

      const printWindow = window.open("", "_blank");

      if (!printWindow) {
        URL.revokeObjectURL(url);

        toast({
          title: "Unable to open print window",
          description: "Please allow pop-ups in your browser and try again.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });

        return;
      }

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Prescription</title>
            <style>
              html,
              body {
                margin: 0;
                padding: 0;
                width: 100%;
                height: 100%;
                overflow: hidden;
              }

              iframe {
                width: 100%;
                height: 100%;
                border: none;
              }
            </style>
          </head>

          <body>
            <iframe src="${url}"></iframe>
          </body>
        </html>
      `);

      printWindow.document.close();

      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.focus();
          printWindow.print();
        }, 500);
      };

      XMLHttpRequest;
      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 60000);
    } catch (error) {
      console.error("Print error:", error);

      toast({
        title: "Print failed",
        description:
          error instanceof Error
            ? error.message
            : "Unable to print prescription.",
        status: "error",
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setPrinting(false);
    }
  };

  const handleDownload = async () => {
    try {
      setDownloading(true);

      const response = await fetch("/api/prescription/download", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          appointmentId: appointment.id,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to process prescription download",
        );
      }

      const blob = await pdf(
        <PrescriptionPDF appointment={appointment} />,
      ).toBlob();

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `prescription-${appointment.id}.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      /**
       * Clean up object URL.
       */
      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

      /**
       * STEP 4
       *
       * Show billing information.
       */
      if (data.alreadyCharged) {
        toast({
          title: "Prescription downloaded",
          description: "This prescription was already billed previously.",
          status: "info",
          duration: 3000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Prescription downloaded",
          description: `₹${data.amount} has been added to your monthly PDF usage.`,
          status: "success",
          duration: 3500,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error("Download error:", error);

      toast({
        title: "Download failed",
        description:
          error instanceof Error ? error.message : "Something went wrong.",
        status: "error",
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Box>
      <Flex justify="flex-end" gap={3} mb={3}>
        <Button
          variant="outline"
          onClick={handlePrint}
          isLoading={printing}
          loadingText="Preparing"
          isDisabled={printing || downloading}
        >
          Print
        </Button>

        <Button
          colorScheme="blue"
          onClick={handleDownload}
          isLoading={downloading}
          loadingText="Downloading"
          isDisabled={printing}
        >
          Download PDF
        </Button>
      </Flex>

      <Box
        width="100%"
        height="750px"
        border="1px solid"
        borderColor="gray.200"
        borderRadius="md"
        overflow="hidden"
      >
        <PDFViewer width="100%" height="100%" showToolbar={false}>
          <PrescriptionPDF appointment={appointment} />
        </PDFViewer>
      </Box>
    </Box>
  );
}
