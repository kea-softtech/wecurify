"use client";

import { getDoctorAppointments } from "@/src/app/api/clinicapi";
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  Flex,
  Spinner,
  Text,
} from "@chakra-ui/react";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../appointment/calendar.css";

interface Appointment {
  id: string;
  appointmentDate: string;

  clinic: {
    id: string;
    clinicName: string;
  };

  patient: {
    id: string;
    fullName: string;
  };

  slot: {
    startTime: string;
    endTime: string;
  };
}

interface Props {
  doctorId: string;
}

export default function DoctorAppointmentCalendar({ doctorId }: Props) {
  console.log("doctorId in DoctorAppointmentCalendar======>>", doctorId);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const router = useRouter();

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await getDoctorAppointments(doctorId);
      console.log("res in DoctorAppointmentCalendar======>>", res.data);
      setAppointments(res?.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (doctorId) {
      fetchAppointments();
    }
  }, [doctorId]);

  const groupedAppointments = useMemo(() => {
    const filteredAppointments = appointments.filter(
      (appointment) =>
        dayjs(appointment.appointmentDate).format("YYYY-MM-DD") ===
        dayjs(selectedDate).format("YYYY-MM-DD"),
    );

    return filteredAppointments.reduce(
      (acc, appointment) => {
        const clinicId = appointment.clinic.id;

        if (!acc[clinicId]) {
          acc[clinicId] = {
            clinicName: appointment.clinic.clinicName,
            appointments: [],
          };
        }

        acc[clinicId].appointments.push(appointment);

        return acc;
      },
      {} as Record<
        string,
        {
          clinicName: string;
          appointments: Appointment[];
        }
      >,
    );
  }, [appointments, selectedDate]);

  const appointmentDates = useMemo(() => {
    return appointments.map((appointment) =>
      dayjs(appointment.appointmentDate).format("YYYY-MM-DD"),
    );
  }, [appointments]);

  if (loading) {
    return (
      <Flex justify="center" align="center" minH="300px">
        <Spinner />
      </Flex>
    );
  }

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="lg"
      p={6}
      w="100%"
    >
      <Flex
        direction={{
          base: "column",
          lg: "row",
        }}
        gap={8}
      >
        {/* LEFT SECTION */}
        <Box flex={1}>
          <Calendar
            value={selectedDate}
            onChange={(value) => setSelectedDate(value as Date)}
            tileContent={({ date }) => {
              const hasAppointment = appointmentDates.includes(
                dayjs(date).format("YYYY-MM-DD"),
              );

              return hasAppointment ? (
                <Box
                  mt="2px"
                  mx="auto"
                  w="6px"
                  h="6px"
                  bg="#23459C"
                  borderRadius="full"
                />
              ) : null;
            }}
          />
        </Box>

        {/* RIGHT SECTION */}
        <Box flex={1}>
          <Flex justify="space-between" align="center" mb={5}>
            {/* <Heading size="md">Appointments</Heading> */}

            <Button
              bg="#23459C"
              color={"white"}
              onClick={() =>
                router.push(`/doctor/${doctorId}/appointments/search-patient
`)
              }
            >
              Schedule Appointment
            </Button>
          </Flex>

          {Object.keys(groupedAppointments).length === 0 ? (
            <Box
              border="1px dashed"
              borderColor="gray.300"
              borderRadius="md"
              p={8}
              textAlign="center"
            >
              <Text color="gray.500">No appointments for selected date</Text>
            </Box>
          ) : (
            <Accordion allowMultiple>
              {Object.entries(groupedAppointments).map(
                ([clinicId, clinicData]) => (
                  <AccordionItem key={clinicId}>
                    <AccordionButton bg="#23459C" color="white">
                      <Box flex="1" textAlign="left">
                        {clinicData.clinicName}
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>

                    <AccordionPanel>
                      {clinicData.appointments.map((appointment) => (
                        <Flex
                          key={appointment.id}
                          justify="space-between"
                          p={3}
                          bg="gray.100"
                          mb={2}
                          borderRadius="md"
                        >
                          <Text>{appointment.patient.fullName}</Text>

                          <Text>
                            {dayjs(appointment.slot.startTime).format("HH:mm")}
                          </Text>
                        </Flex>
                      ))}
                    </AccordionPanel>
                  </AccordionItem>
                ),
              )}
            </Accordion>
          )}
        </Box>
      </Flex>
    </Box>
  );
}
