"use client";
import {
  getClinicAppointmetsWithStatus,
  getDocorClinics,
  getDoctorAppointmentsWithStatus,
} from "@/src/app/api/clinicapi";
import { getChildDoctor, getDoctor } from "@/src/app/api/doctorapi";
import type {
  Appointment,
  AppointmentIB,
  ClinicPayload,
  Doctor,
} from "@/src/component/interfaces/wecurify";
import ConsultationCard from "@/src/component/ui/consultationcard";
import { useHeader } from "@/src/component/ui/headercontext";
import { Box, Flex, Heading, Select, SimpleGrid, Text } from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppointmentsPage() {
  const params = useParams();
  const doctorId = params?.id as string;
  const router = useRouter();
  const { setHeader } = useHeader();
  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [selectedClinic, setSelectedClinic] = useState("");
  const [appointments, setAppointments] = useState<AppointmentIB[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");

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
    fetchDoctors();
  }, []);

  useEffect(() => {
    fetchAppointments(selectedClinic);
  }, [selectedClinic]);

  const fetchAppointments = async (clinicId?: string) => {
    try {
      let res;

      if (clinicId) {
        // Selected clinic
        res = await getClinicAppointmetsWithStatus(clinicId, "ONGOING");
      } else {
        // No clinic selected → ALL clinics
        res = await getDoctorAppointmentsWithStatus(doctorId, "ONGOING");
      }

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

      setAppointments(formatted);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchClinics = async () => {
    try {
      const res = await getDocorClinics(doctorId);

      setClinics(res.data);

      // if (res.data.length > 0) {
      //   setSelectedClinic(res.data[0].id);
      // }
    } catch (err) {
      console.log(err);
    }
  };
  const fetchDoctors = async () => {
    try {
      const parentRes = await getDoctor(doctorId);

      const childRes = await getChildDoctor(doctorId);

      const parentDoctor = parentRes.data;

      const childDoctors = childRes.data || [];

      setDoctors([parentDoctor, ...childDoctors]);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <Box>
        <Flex minH="100vh" direction="column">
          <Flex flex="1">
            <Box flex="1" p={6}>
              <Heading size="sm" mb={4}>
                ONGOING APPOINTMENTS
              </Heading>

              <Flex gap={6} mb={6}>
                <Select
                  placeholder="Select Clinics"
                  value={selectedClinic}
                  onChange={(e) => setSelectedClinic(e.target.value)}
                >
                  {clinics.map((clinic) => (
                    <option key={clinic.id} value={clinic.id}>
                      {clinic.clinicName}
                    </option>
                  ))}
                </Select>

                <Select
                  placeholder="All Doctors"
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                >
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name}
                    </option>
                  ))}
                </Select>
              </Flex>

              {appointments.length === 0 ? (
                <Text>No ongoing appointments found.</Text>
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
                        router.push(
                          `/doctor/${doctorId}/consultation?aptId=${appointment.id}&pId=${appointment.patientId}&cId=${appointment.clinicId}`,
                        );
                      }}
                    />
                  ))}
                </SimpleGrid>
              )}
            </Box>
          </Flex>
        </Flex>
      </Box>
    </>
  );
}
