"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Spinner,
  Stat,
  StatLabel,
  StatNumber,
  Text,
} from "@chakra-ui/react";

interface UsageData {
  month: string;
  pdfCount: number;
  amount: number;
  currency: string;
}

export default function PdfUsageCard({ doctorId }: { doctorId: string }) {
  const [usage, setUsage] = useState<UsageData | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const response = await fetch(
          `/api/prescription/billing/usage?doctorId=${doctorId}`,
        );

        const data = await response.json();

        if (data.success) {
          setUsage(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsage();
  }, [doctorId]);

  if (loading) {
    return <Spinner />;
  }

  if (!usage) {
    return null;
  }

  return (
    <Box
      border="1px solid"
      borderColor="gray.200"
      borderRadius="lg"
      p={5}
      bg="white"
    >
      <Flex justify="space-between" align="center" mb={5}>
        <Box>
          <Heading size="md">Prescription PDF Usage</Heading>

          <Text fontSize="sm" color="gray.500" mt={1}>
            Current billing period
          </Text>
        </Box>

        <Text fontSize="sm" color="gray.500">
          ₹5 / PDF
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
        <Stat>
          <StatLabel>PDFs Generated</StatLabel>

          <StatNumber>{usage.pdfCount}</StatNumber>
        </Stat>

        <Stat>
          <StatLabel>Current Usage</StatLabel>

          <StatNumber>₹{usage.amount.toFixed(2)}</StatNumber>
        </Stat>
      </SimpleGrid>

      <Text mt={5} fontSize="sm" color="gray.500">
        Your usage will be billed at the end of the billing period.
      </Text>
    </Box>
  );
}
