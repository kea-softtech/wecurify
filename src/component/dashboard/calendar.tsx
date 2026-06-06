"use client";

import { useState } from "react";
import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function DashboardCalendar() {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      p={5}
      minH="420px"
    >
      <Flex justify="space-between" mb={6}>
        <Text fontWeight="600">Schedule</Text>

        <Button size="sm" bg="app.primary" color="white">
          Schedule Appointment
        </Button>
      </Flex>

      <Flex gap={10}>
        <Box flex={1}>
          <DayPicker mode="single" selected={selected} onSelect={setSelected} />
        </Box>

        <Box flex={1}>
          <Heading size="sm" mb={4}>
            Appointments
          </Heading>

          <Text color="gray.500">
            Appointments are not available on this date. Please select another
            day.
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}
