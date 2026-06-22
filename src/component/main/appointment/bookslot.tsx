"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";

import { createAppointment, getClinicById } from "@/src/app/api/clinicapi";
import {
  BookSlotClinic,
  ClinicSlot,
  Schedule,
  ShiftIB,
} from "../../constants/wecurify";
import BookingConfirmationModal from "./bookslotmodal";

interface Props {
  clinicId: string;
  patientId: string;
  doctorId: string;
}

export default function BookSlotPage({ clinicId, doctorId, patientId }: Props) {
  const [clinic, setClinic] = useState<BookSlotClinic>();
  const [loading, setLoading] = useState(true);

  const [selectedDay, setSelectedDay] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<ClinicSlot | null>(null);

  const [selectedDate, setSelectedDate] = useState<{
    date: Date;
    schedule: Schedule;
  } | null>(null);

  const { isOpen, onOpen, onClose } = useDisclosure();

  const [bookingLoading, setBookingLoading] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);
  useEffect(() => {
    fetchClinic();
  }, []);

  const fetchClinic = async () => {
    try {
      const res = await getClinicById(clinicId);

      setClinic(res.data);

      if (res.data?.schedules?.length) {
        setSelectedDay(res.data.schedules[0]);
      }
      if (res.data?.schedules?.length) {
        const firstDate = availableDates?.[0];

        if (firstDate) {
          setSelectedDate(firstDate);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const groupedShifts = useMemo<ShiftIB[]>(() => {
    return (selectedDate?.schedule?.shifts as ShiftIB[]) || [];
  }, [selectedDate]);

  const next7Days = useMemo(() => {
    const startDate = new Date();

    startDate.setDate(startDate.getDate() + weekOffset * 7);

    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startDate);

      date.setDate(startDate.getDate() + i);

      const dayName = date
        .toLocaleDateString("en-US", {
          weekday: "long",
        })
        .toUpperCase();

      const schedule = clinic?.schedules?.find(
        (s: Schedule) => s.dayOfWeek === dayName,
      );

      return {
        date,
        schedule,
        isAvailable: !!schedule,
      };
    });
  }, [clinic, weekOffset]);

  const availableDates = useMemo(() => {
    if (!clinic?.schedules) return [];

    const dates: {
      date: Date;
      schedule: Schedule;
    }[] = [];

    for (let i = 0; i < 30; i++) {
      const date = new Date();

      date.setDate(date.getDate() + i);

      const dayName = date
        .toLocaleDateString("en-US", {
          weekday: "long",
        })
        .toUpperCase();

      const schedule = clinic.schedules.find(
        (s: Schedule) => s.dayOfWeek === dayName,
      );

      if (schedule) {
        dates.push({
          date: new Date(date),
          schedule,
        });
      }
    }

    return dates;
  }, [clinic]);

  const formatTime = (time: string) => {
    return new Date(time).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleBookAppointment = async () => {
    if (!selectedSlot) return;

    try {
      setBookingLoading(true);

      // console.log("Booking Slot:", selectedSlot);
      await createAppointment({
        clinicId,
        slotId: selectedSlot.id,
        patientId,
        doctorId,
        appointmentDate: selectedDate?.date.toISOString() || "",
      });

      // await updateSlotStatus(selectedSlot.id, {
      //   isBooked: true,
      // });

      await fetchClinic();
      onClose();

      setSelectedSlot(null);

      fetchClinic();
    } catch (error) {
      console.error(error);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <Flex justify="center" mt={10}>
        <Spinner size="lg" />
      </Flex>
    );
  }

  return (
    <>
      <Box
        bg="white"
        borderRadius="xl"
        overflow="hidden"
        border="1px solid"
        borderColor="gray.200"
      >
        {/* Header */}
        <Flex bg="blue.50" p={6} justify="space-between" align="center">
          <Flex gap={4} align="center">
            <Image
              src={clinic?.document?.[0]?.fileUrl || ""}
              boxSize="70px"
              borderRadius="full"
              alt={clinic?.clinicName}
              // fallbackSrc="/images/logo/small_wecurify_logo@3x.png"
            />

            <Box>
              <Heading size="md">{clinic?.clinicName}</Heading>

              <Text color="gray.600">{clinic?.address}</Text>
            </Box>
          </Flex>
        </Flex>

        {/* Content */}
        <Box p={6}>
          {/* Header */}
          <Flex justify="space-between" align="center" mb={6}>
            <Button
              variant="outline"
              onClick={() => setWeekOffset((prev) => Math.max(0, prev - 1))}
            >
              Previous Week
            </Button>

            <Heading size="md">
              {next7Days[0]?.date.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
            </Heading>

            <Button
              variant="outline"
              onClick={() => setWeekOffset((prev) => prev + 1)}
            >
              Next Week
            </Button>
          </Flex>

          {/* Date Strip */}
          <SimpleGrid
            columns={{
              base: 2,
              sm: 4,
              md: 7,
            }}
            spacing={2}
            mb={8}
          >
            {next7Days.map((item) => {
              const isSelected =
                selectedDate?.date.toDateString() === item.date.toDateString();

              return (
                <Box
                  key={item.date.toISOString()}
                  p={2}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={isSelected ? "blue.500" : "gray.200"}
                  bg={isSelected ? "blue.500" : "white"}
                  color={isSelected ? "white" : "inherit"}
                  cursor={item.isAvailable ? "pointer" : "not-allowed"}
                  opacity={item.isAvailable ? 1 : 0.5}
                  textAlign="center"
                  transition="all 0.2s"
                  onClick={() => {
                    if (!item.isAvailable) return;

                    setSelectedDate({
                      date: item.date,
                      schedule: item.schedule!,
                    });

                    setSelectedSlot(null);
                  }}
                >
                  <Text fontSize="sm" fontWeight="600">
                    {item.date.toLocaleDateString("en-IN", {
                      weekday: "short",
                    })}
                  </Text>

                  <Text fontSize="3xl" fontWeight="bold" my={1}>
                    {item.date.getDate()}
                  </Text>

                  <Text fontSize="sm">
                    {item.date.toLocaleDateString("en-IN", {
                      month: "short",
                    })}
                  </Text>

                  <Text
                    mt={2}
                    fontSize="xs"
                    color={
                      isSelected
                        ? "white"
                        : item.isAvailable
                          ? "green.500"
                          : "red.400"
                    }
                  >
                    {item.isAvailable ? "Available" : "Closed"}
                  </Text>
                </Box>
              );
            })}
          </SimpleGrid>

          {/* Slots */}
          <VStack align="stretch" spacing={8}>
            {groupedShifts.map((shift: ShiftIB) => (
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
                    ?.filter((slot: ClinicSlot) => !slot.isBooked)
                    .map((slot: ClinicSlot) => (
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

          {/* Selected Slot */}
          {selectedSlot && (
            <Box
              mt={8}
              p={5}
              bg="blue.50"
              borderRadius="xl"
              border="1px solid"
              borderColor="blue.100"
            >
              <Text fontSize="lg" fontWeight="bold">
                Selected Appointment
              </Text>

              <Text mt={2}>
                {selectedDate?.date.toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Text>

              <Text>
                {formatTime(selectedSlot.startTime)}
                {" - "}
                {formatTime(selectedSlot.endTime)}
              </Text>

              <Button mt={4} colorScheme="blue" size="lg" onClick={onOpen}>
                Book Appointment
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      <BookingConfirmationModal
        isOpen={isOpen}
        onClose={onClose}
        clinicName={clinic?.clinicName ?? ""}
        slotTime={
          selectedSlot
            ? `${formatTime(selectedSlot.startTime)} - ${formatTime(
                selectedSlot.endTime,
              )}`
            : ""
        }
        loading={bookingLoading}
        onConfirm={handleBookAppointment}
      />
    </>
  );
}
