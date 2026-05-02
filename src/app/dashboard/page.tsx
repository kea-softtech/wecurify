// app/dashboard/page.tsx
"use client";

import { Box, Flex, Heading, Text, Button, SimpleGrid } from "@chakra-ui/react";
import Sidebar from "../component/ui/sidebar";

export default function DashboardPage() {
  return (
    <Flex minH="100vh" bg="app.primary">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box flex="1" p={6} color="app.color">
        <Heading size="md" mb={4} color="app.primary">
          General Info
        </Heading>

        {/* Calendar placeholder */}
        <Box bg="app.color" color="black" p={4} rounded="md" shadow="md" mb={6}>
          <Text mb={2} fontWeight="semibold" color="app.">
            April 2026
          </Text>
          primary
          <Button
            bg="app.primary"
            color="white"
            _hover={{ bg: "app.background" }}
          >
            Schedule Appointment
          </Button>
          <Text mt={4} color="app.error">
            Appointments are not available on this date. Please select another
            day.
          </Text>
        </Box>

        {/* Doctor Profile */}
        <Box
          bg="app.color"
          color="app.darkcolor"
          p={4}
          rounded="md"
          shadow="md"
        >
          <Text fontWeight="bold" color="app.primary">
            Dr. Radhika Mane
          </Text>
          <SimpleGrid columns={2} spacing={4} mt={4}>
            <Box bg="gray.100" p={4} rounded="md" textAlign="center">
              <Text fontSize="lg" fontWeight="bold">
                0
              </Text>
              <Text>Appointments</Text>
            </Box>
            <Box bg="app.gray" p={4} rounded="md" textAlign="center">
              <Text fontSize="lg" fontWeight="bold">
                1
              </Text>
              <Text>Total Patients</Text>
            </Box>
          </SimpleGrid>
        </Box>
      </Box>
    </Flex>
  );
}
