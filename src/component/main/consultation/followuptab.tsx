"use client";

import {
  getScheduleByClinic,
  updateAppointmentStatus,
} from "@/src/app/api/clinicapi";
import {
  Box,
  Button,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  useToast,
} from "@chakra-ui/react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useEffect, useMemo, useState } from "react";
import "../consultation/calendar.css";
import { createFollowUp } from "@/src/app/api/consultationapi";
interface Props {
  doctorId: string;
  clinicId: string;
  appointmentId?: string;
}

interface Slot {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

interface Shift {
  id: string;
  shiftName: string;
  slots: Slot[];
}

interface Schedule {
  id: string;
  dayOfWeek: string;
  shifts: Shift[];
}

export default function FollowUpTab({ clinicId, appointmentId }: Props) {
  const [schedule, setSchedule] = useState<Schedule[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState("");
  const toast = useToast();

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const res = await getScheduleByClinic(clinicId);
        setSchedule(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    if (clinicId) {
      fetchSchedule();
    }
  }, [clinicId]);

  const dayName = useMemo(() => {
    return selectedDate
      .toLocaleDateString("en-US", {
        weekday: "long",
      })
      .toUpperCase();
  }, [selectedDate]);

  const selectedSchedule = schedule.find((item) => item.dayOfWeek === dayName);

  const formatTime = (time: string) =>
    new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleSave = async () => {
    if (!appointmentId) {
      toast({
        title: "Appointment not found",
        status: "error",
      });
      return;
    }

    if (!selectedSlot) {
      toast({
        title: "Please select a slot",
        status: "warning",
      });
      return;
    }

    try {
      await createFollowUp({
        appointmentId,
        slotId: selectedSlot,
        followUpDate: selectedDate.toISOString(),
        isCompleted: false,
      });
      await updateAppointmentStatus("IN_PROGRESS", appointmentId);

      toast({
        title: "Follow-up created successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error(error);

      toast({
        title: "Failed to create follow-up",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <>
      <Flex gap={10} align="flex-start">
        {/* Calendar */}

        <Box>
          <Heading size="sm" mb={4}>
            Follow-up Date
          </Heading>

          <Calendar
            value={selectedDate}
            onChange={(value) => setSelectedDate(value as Date)}
            minDate={new Date()}
          />
        </Box>

        {/* Slots */}

        <Box flex={1}>
          <Heading size="sm" mb={5}>
            Available Slots
          </Heading>

          {!selectedSchedule ? (
            <Text color="red.500">Slots are unavailable on {dayName}</Text>
          ) : (
            selectedSchedule.shifts.map((shift) => (
              <Box key={shift.id} mb={8}>
                <Text fontWeight="bold" mb={3}>
                  {shift.shiftName}
                </Text>

                <SimpleGrid columns={4} spacing={3}>
                  {shift.slots
                    .filter((slot) => !slot.isBooked)
                    .map((slot) => (
                      <Button
                        key={slot.id}
                        variant={selectedSlot === slot.id ? "solid" : "outline"}
                        colorScheme="blue"
                        onClick={() => setSelectedSlot(slot.id)}
                      >
                        {formatTime(slot.startTime)}
                      </Button>
                    ))}
                </SimpleGrid>
              </Box>
            ))
          )}
        </Box>
      </Flex>
      <Box mt={8} display="flex" justifyContent="flex-end">
        <Button
          colorScheme="blue"
          onClick={handleSave}
          isDisabled={!selectedSlot}
        >
          Save Follow-up
        </Button>
        <Button colorScheme="blue">complete</Button>
      </Box>
    </>
  );
}
