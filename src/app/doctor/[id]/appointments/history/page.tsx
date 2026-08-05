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
import { useHeader } from "@/src/component/ui/headercontext";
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
  const [clinic, setClinic] = useState<ClinicPayload[]>([]);
  const [apt, setApt] = useState<AppointmentIB[]>([]);
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState("INPROGRESS");
  console.log("selectedStatus-------", selectedStatus);
  const [selectedClinic, setSelectedClinic] = useState("");
  // const { setHeader } = useHeader();
  const status = [
    { label: "INPROGRESS", value: "IN_PROGRESS" },
    { label: "INCOMPLETE", value: "INCOMPLETE" },
    { label: "DUE PAYMENTS", value: "DUEPAYMENT" },
    { label: "CANCELLED", value: "CANCELLED" },
    { label: "COMPLETED", value: "COMPLETED" },
  ];
  const [loading, setLoading] = useState(false);

  // useEffect(() => {}, []);

  const fetchClinics = async () => {
    try {
      const res = await getDocorClinics(doctorId);
      setClinic(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchClinics();

    // setHeader({
    //   title: "Appointment History",
    // });
  }, []);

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

      const formattedData = data.data.map((apt: Appointment) => ({
        ...apt,
        clinicName: apt.clinic.clinicName,
        doctorName: apt.doctor.name,
        mobile: apt.patient.mobile,
        name: apt.patient.fullName,
        startTime: apt.slot.startTime,
        followup: apt.followup,
      }));

      setApt(formattedData);
      console.log(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!doctorId) return;
    if (selectedClinic) {
      fetchAppointments(doctorId, selectedStatus, selectedClinic);
    } else {
      fetchAppointments(doctorId, selectedStatus);
    }
  }, [doctorId, selectedStatus, selectedClinic]);

  const handleDelete = async (appointmentId: string) => {
    try {
      await deleteAppointment(appointmentId);
      fetchAppointments(doctorId, selectedStatus, selectedClinic);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Flex minH="100vh" direction="column">
      <Flex flex="1">
        {" "}
        hh
        {/* <Sidebar doctorId={doctorId} /> */}
        <Box flex="1" p={6}>
          <Tabs
            index={status.findIndex((s) => s.value === selectedStatus)}
            onChange={(index) => setSelectedStatus(status[index].value)}
            variant="enclosed"
          >
            <TabList>
              <Tab>INPROGRESS</Tab>
              <Tab>INCOMPLETE</Tab>
              <Tab>DUE PAYMENTS</Tab>
              <Tab>CANCELLED</Tab>
              <Tab>COMPLETED</Tab>
            </TabList>
          </Tabs>

          {/* Filters */}
          <Flex gap={6} my={6}>
            <Select
              placeholder="All Clinics"
              value={selectedClinic}
              onChange={(e) => setSelectedClinic(e.target.value)}
            >
              {clinic.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.clinicName}
                </option>
              ))}
            </Select>

            <Select placeholder="Find Appointments by Doctor">
              <option>Dr. Smith</option>
              <option>Dr. Patel</option>
            </Select>
          </Flex>

          {/* Loading */}
          {loading ? (
            <Center py={20}>
              <Spinner size="xl" thickness="4px" />
            </Center>
          ) : apt.length === 0 ? (
            <Center py={20}>
              <Text color="gray.500" fontSize="lg">
                No appointments found.
              </Text>
            </Center>
          ) : (
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
              {apt.map((a: AppointmentIB) => (
                <ConsultationCard
                  key={a.id}
                  appointmentDate={a.appointmentDate}
                  clinicName={a.clinicName || ""}
                  doctorName={a.doctorName || ""}
                  mobile={a.mobile}
                  name={a.name || ""}
                  startTime={a.startTime}
                  followup={a.followup}
                  OnResume={() =>
                    router.push(
                      `/doctor/${doctorId}/consultation?aptId=${a.id}&pId=${a.patientId}&cId=${a.clinicId}`,
                    )
                  }
                  OnDelete={() => handleDelete(a.id)}
                  status={selectedStatus}
                />
              ))}
            </SimpleGrid>
          )}
        </Box>
      </Flex>
    </Flex>
  );
}
