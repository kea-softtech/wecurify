"use client";

import {
  getDocorClinics,
  getClinicAppointmetsWithStatus,
} from "@/src/app/api/clinicapi";
import {
  Appointment,
  AppointmentIB,
  ClinicPayload,
} from "@/src/component/constants/wecurify";
import ConsultationCard from "@/src/component/ui/consultationcard";
import { useHeader } from "@/src/component/ui/headercontext";
import { Box, Flex, Heading, Select, SimpleGrid, Text } from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppointmentsPage() {
  const params = useParams();
  const doctorId = params.id as string;
  const router = useRouter();
  const { setHeader } = useHeader();

  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [selectedClinic, setSelectedClinic] = useState("");
  const [appointments, setAppointments] = useState<AppointmentIB[]>([]);

  useEffect(() => {
    setHeader({
      title: "Appointments",
      actions: [
        {
          label: "Book Appointment",
          onClick: () => {
            router.push(`/doctor/${doctorId}/appointments/search-patient`);
          },
        },
      ],
    });

    fetchClinics();
  }, []);

  useEffect(() => {
    if (selectedClinic) {
      fetchAppointments(selectedClinic);
    }
  }, [selectedClinic]);

  const fetchClinics = async () => {
    try {
      const res = await getDocorClinics(doctorId);

      setClinics(res.data);

      if (res.data.length > 0) {
        setSelectedClinic(res.data[0].id);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAppointments = async (clinicId: string) => {
    try {
      const res = await getClinicAppointmetsWithStatus(clinicId, "ONGOING");

      const formatted = res.data.map((apt: Appointment) => ({
        ...apt,
        clinicName: apt.clinic.clinicName,
        doctorName: apt.doctor.name,
        mobile: apt.patient.mobile,
        name: apt.patient.fullName,
        startTime: apt.slot.startTime,
        clinicId: apt.clinic.id,
        patientId: apt.patient.id,
        followupstartTime: apt.followup?.[0]?.slots?.startTime,
        followupdate: apt.followup?.[0]?.followUpDate,
      }));

      console.log(formatted);
      setAppointments(formatted);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box>
      <Flex minH="100vh" direction="column">
        <Flex flex="1">
          <Box flex="1" p={6}>
            <Heading size="sm" mb={4}>
              ONGOING APPOINTMENTS
            </Heading>

            <Flex gap={6} mb={6}>
              <Select
                value={selectedClinic}
                onChange={(e) => setSelectedClinic(e.target.value)}
              >
                {clinics.map((clinic) => (
                  <option key={clinic.id} value={clinic.id}>
                    {clinic.clinicName}
                  </option>
                ))}
              </Select>

              <Select placeholder="Find Appointments by Doctor">
                <option>Dr. Smith</option>
              </Select>
            </Flex>

            {appointments.length === 0 ? (
              <Text color="gray.500">Appointments are not Available</Text>
            ) : (
              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
                {appointments.map((appointment) => (
                  <ConsultationCard
                    key={appointment.id}
                    appointmentDate={appointment.appointmentDate}
                    clinicName={appointment.clinicName || ""}
                    doctorName={appointment.doctorName || ""}
                    mobile={appointment.mobile}
                    name={appointment.name || ""}
                    startTime={appointment.startTime}
                    status={appointment.status}
                    followupDate={appointment.followupdate}
                    followupstartTime={appointment.followupstartTime}
                    OnStart={() => {
                      // router.push(
                      //   `/doctor/${doctorId}/appointments/consultation/${appointment.id}`,
                      // );
                      router.push(
                        `/doctor/${doctorId}/consultation?aptId=${appointment.id}&pId=${appointment.patientId}&cId=${appointment.clinicId}`,
                      );
                      console.log("start clicked");
                    }}
                  />
                ))}
              </SimpleGrid>
            )}
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
}
