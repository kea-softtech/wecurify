"use client";

import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Heading,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";

import { getClinicById } from "@/src/app/api/clinicapi";

interface Props {
  clinicId: string;
}

export default function BookSlotPage({ clinicId }: Props) {
  const [clinic, setClinic] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [selectedDay, setSelectedDay] = useState<any>(null);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);

  useEffect(() => {
    fetchClinic();
  }, []);

  const fetchClinic = async () => {
    try {
      const res = await getClinicById(clinicId);

      setClinic(res.data);

      if (res.data.schedules.length) {
        setSelectedDay(res.data.schedules[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  const groupedShifts = useMemo(() => {
    if (!selectedDay) return [];

    return selectedDay.shifts;
  }, [selectedDay]);

  const formatTime = (time: string) => {
    return new Date(time).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  if (loading) {
    return (
      <Flex justify="center" mt={10}>
        <Spinner />
      </Flex>
    );
  }

  return (
    <Box bg="white" borderRadius="lg" overflow="hidden">
      {/* Header */}
      <Flex bg="blue.50" p={6} justify="space-between" align="center">
        <Flex gap={4} align="center">
          <Image
            src={clinic.document?.[0]?.fileUrl}
            boxSize="60px"
            borderRadius="full"
            alt={clinic.clinicName}
          />

          <Box>
            <Heading size="md">{clinic.clinicName}</Heading>

            <Text color="gray.600">{clinic.address}</Text>
          </Box>
        </Flex>
      </Flex>

      {/* Body */}
      <Grid
        templateColumns="280px 1fr"
        border="1px solid"
        borderColor="gray.200"
      >
        {/* Left Side */}
        <GridItem borderRight="1px solid" borderColor="gray.200" p={4}>
          <VStack align="stretch" spacing={3}>
            {clinic.schedules.map((schedule: any) => (
              <Button
                key={schedule.id}
                variant={selectedDay?.id === schedule.id ? "solid" : "outline"}
                colorScheme="blue"
                onClick={() => {
                  setSelectedDay(schedule);
                  setSelectedSlot(null);
                }}
              >
                {schedule.dayOfWeek}
              </Button>
            ))}
          </VStack>
        </GridItem>

        {/* Right Side */}
        <GridItem p={6}>
          <VStack align="stretch" spacing={6}>
            {groupedShifts.map((shift: any) => (
              <Box key={shift.id}>
                <Heading size="sm" mb={4}>
                  {shift.shiftName}
                </Heading>

                <SimpleGrid
                  columns={{
                    base: 2,
                    md: 4,
                    lg: 6,
                  }}
                  spacing={3}
                >
                  {shift.slots
                    .filter((slot: any) => !slot.isBooked)
                    .map((slot: any) => (
                      <Button
                        key={slot.id}
                        variant={
                          selectedSlot?.id === slot.id ? "solid" : "outline"
                        }
                        colorScheme="blue"
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {formatTime(slot.startTime)}
                      </Button>
                    ))}
                </SimpleGrid>
              </Box>
            ))}
          </VStack>

          {selectedSlot && (
            <Box mt={8} p={4} borderRadius="md" bg="gray.50">
              <Text fontWeight="bold">Selected Slot</Text>

              <Text mt={2}>
                {selectedDay.dayOfWeek} • {formatTime(selectedSlot.startTime)}
              </Text>

              <Button mt={4} colorScheme="blue" size="lg">
                Book Appointment
              </Button>
            </Box>
          )}
        </GridItem>
      </Grid>
    </Box>
  );
}
