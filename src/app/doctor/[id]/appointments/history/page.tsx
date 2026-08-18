"use client";

import {
  deleteAppointment,
  getClinicAppointmetsWithStatus,
  getDocorClinics,
  getDoctorAppointmentsWithStatus,
} from "@/src/app/api/clinicapi";

import type {
  Appointment,
  AppointmentIB,
  ClinicPayload,
} from "@/src/component/interfaces/wecurify";

import ConsultationCard from "@/src/component/ui/consultationcard";

import {
  Box,
  Center,
  Flex,
  Select,
  SimpleGrid,
  Spinner,
  Tab,
  TabList,
  Tabs,
  Text,
} from "@chakra-ui/react";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppointmentsHistoryPage() {
  const params = useParams();
  const doctorId = params.id as string;
  const router = useRouter();
  const [clinic, setClinic] = useState<ClinicPayload[]>([]);
  const [apt, setApt] = useState<AppointmentIB[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("IN_PROGRESS");
  const [selectedClinic, setSelectedClinic] = useState("");
  const [loading, setLoading] = useState(false);
  const status = [
    {
      label: "INPROGRESS",
      value: "IN_PROGRESS",
    },
    {
      label: "INCOMPLETE",
      value: "INCOMPLETE",
    },
    {
      label: "DUE PAYMENTS",
      value: "DUEPAYMENT",
    },
    {
      label: "CANCELLED",
      value: "CANCELLED",
    },
    {
      label: "COMPLETED",
      value: "COMPLETED",
    },
  ];
  useEffect(() => {
    if (!doctorId) return;

    const fetchClinics = async () => {
      try {
        const res = await getDocorClinics(doctorId);

        setClinic(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchClinics();
  }, [doctorId]);

  const fetchAppointments = async (
    doctorId: string,
    status: string,
    clinicId?: string,
  ) => {
    setLoading(true);

    try {
      let data;
      if (clinicId) {
        data = await getClinicAppointmetsWithStatus(clinicId, status);
      } else {
        data = await getDoctorAppointmentsWithStatus(doctorId, status);
      }

      const formattedData: AppointmentIB[] = data.data.map(
        (appointment: Appointment) => ({
          ...appointment,

          clinicName: appointment.clinic.clinicName,

          doctorName: appointment.doctor.name,

          mobile: appointment.patient.mobile,

          name: appointment.patient.fullName,

          startTime: appointment.slot.startTime,

          followup: appointment.followup,
        }),
      );

      setApt(formattedData);
    } catch (error) {
      console.log(error);

      setApt([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!doctorId) return;

    fetchAppointments(doctorId, selectedStatus, selectedClinic || undefined);
  }, [doctorId, selectedStatus, selectedClinic]);

  const handleDelete = async (appointmentId: string) => {
    try {
      await deleteAppointment(appointmentId);
      await fetchAppointments(
        doctorId,
        selectedStatus,
        selectedClinic || undefined,
      );
    } catch (error) {
      console.log(error);
    }
  };

  const selectedTabIndex = status.findIndex(
    (item) => item.value === selectedStatus,
  );
  return (
    <Flex minH="100vh" direction="column" bg="#F5F6F8">
      <Box
        w="100%"
        maxW="1600px"
        mx="auto"
        px={{
          base: 4,
          md: 6,
          lg: 8,
        }}
        py={{
          base: 5,
          md: 6,
        }}
      >
        <Box bg="white" borderBottom="1px solid" borderColor="gray.200" mb={5}>
          <Tabs
            index={selectedTabIndex === -1 ? 0 : selectedTabIndex}
            onChange={(index) => {
              setSelectedStatus(status[index].value);
            }}
            variant="unstyled"
          >
            <TabList
              w="100%"
              px={{
                base: 2,
                md: 4,
              }}
              overflowX="auto"
              css={{
                scrollbarWidth: "none",

                "&::-webkit-scrollbar": {
                  display: "none",
                },
              }}
            >
              {status.map((item) => (
                <Tab
                  key={item.value}
                  position="relative"
                  px={{
                    base: 3,
                    md: 5,
                  }}
                  py={4}
                  fontSize={{
                    base: "xs",
                    md: "sm",
                  }}
                  fontWeight="500"
                  color="#333333"
                  whiteSpace="nowrap"
                  _hover={{
                    color: "#1A3C8B",
                  }}
                  _selected={{
                    color: "#1A3C8B",
                  }}
                >
                  {item.label}

                  <Box
                    position="absolute"
                    bottom="0"
                    left="0"
                    right="0"
                    h="2px"
                    bg={
                      selectedStatus === item.value ? "#1A3C8B" : "transparent"
                    }
                  />
                </Tab>
              ))}
            </TabList>
          </Tabs>
        </Box>

        <Box mb={5}>
          <Flex
            gap={5}
            direction={{
              base: "column",
              md: "row",
            }}
          >
            <Box flex="1">
              <Text mb={2} fontSize="sm" fontWeight="600" color="gray.700">
                Find Appointments by Clinic
              </Text>

              <Select
                value={selectedClinic}
                onChange={(e) => setSelectedClinic(e.target.value)}
                bg="white"
                borderColor="gray.300"
                borderRadius="md"
                size="md"
              >
                <option value="">Select Clinic</option>

                {clinic.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.clinicName}
                  </option>
                ))}
              </Select>
            </Box>

            {/* DOCTOR */}

            <Box flex="1">
              <Text mb={2} fontSize="sm" fontWeight="600" color="gray.700">
                Find Appointments by doctor
              </Text>

              <Select
                bg="white"
                borderColor="gray.300"
                borderRadius="md"
                size="md"
                placeholder="Select doctor"
              >
                <option value="smith">Dr. Smith</option>

                <option value="patel">Dr. Patel</option>
              </Select>
            </Box>
          </Flex>
        </Box>

        {loading ? (
          <Center py={20}>
            <Spinner size="lg" thickness="3px" color="#1A3C8B" />
          </Center>
        ) : apt.length === 0 ? (
          <Center py={20}>
            <Text color="gray.500" fontSize="md">
              No appointments found.
            </Text>
          </Center>
        ) : (
          <SimpleGrid
            columns={{
              base: 1,
              md: 2,
              lg: 3,
            }}
            spacing={5}
            justifyItems="start"
          >
            {apt.map((appointment: AppointmentIB) => (
              <Box
                key={appointment.id}
                w="100%"
                maxW={{
                  base: "100%",
                  md: "320px",
                  lg: "360px",
                }}
              >
                <ConsultationCard
                  appointmentDate={appointment.appointmentDate}
                  clinicName={appointment.clinicName || ""}
                  doctorName={appointment.doctorName || ""}
                  mobile={appointment.mobile}
                  name={appointment.name || ""}
                  startTime={appointment.startTime}
                  followup={appointment.followup}
                  OnResume={() =>
                    router.push(
                      `/doctor/${doctorId}/consultation?aptId=${appointment.id}&pId=${appointment.patientId}&cId=${appointment.clinicId}`,
                    )
                  }
                  OnDelete={() => handleDelete(appointment.id)}
                  status={selectedStatus}
                />
              </Box>
            ))}
          </SimpleGrid>
        )}
      </Box>
    </Flex>
  );
}
