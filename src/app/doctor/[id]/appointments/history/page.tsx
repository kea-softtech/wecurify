"use client";
import {
  deleteAppointment,
  getClinicAppointmets,
  getClinicAppointmetsWithStatus,
  getDocorClinics,
  getDoctorAppointmentsWithStatus,
} from "@/src/app/api/clinicapi";

import {
  Appointment,
  AppointmentIB,
  ClinicPayload,
} from "@/src/component/constants/wecurify";
import ConsultationCard from "@/src/component/ui/consultationcard";
import { useHeader } from "@/src/component/ui/headercontext";
import {
  Box,
  Flex,
  Center,
  Spinner,
  Heading,
  Select,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppointmentsHistoryPage() {
  const params = useParams();
  const doctorId = params.id as string;
  const [clinic, setClinic] = useState<ClinicPayload[]>([]);
  const [apt, setApt] = useState<AppointmentIB[]>([]);
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState("ONGOING");
  const [selectedClinic, setSelectedClinic] = useState("");
  const { setHeader } = useHeader();
  const statuses = [
    { label: "INPROGRESS", value: "IN_PROGRESS" },
    { label: "INCOMPLETE", value: "INCOMPLETE" },
    { label: "DUE PAYMENTS", value: "DUEPAYMENT" },
    { label: "CANCELLED", value: "CANCELLED" },
    { label: "COMPLETED", value: "COMPLETED" },
  ];
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchClinics();

    // setHeader({
    //   title: "Appointment History",
    // });
  }, []);

  const fetchClinics = async () => {
    try {
      const res = await getDocorClinics(doctorId);
      setClinic(res.data);
    } catch (error) {
      console.log(error);
    }
  };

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
        console.log("fetchAppointments----clinicId---", data.data);
      } else {
        data = await getDoctorAppointmentsWithStatus(doctorId, status);
        console.log("fetchAppointments----doctorId---", data.data);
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

      console.log("formattedData[0]", formattedData[0]);
      console.log("formattedData[0].followup", formattedData[0].followup);

      setApt(formattedData);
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
        {/* <Sidebar doctorId={doctorId} /> */}

        <Box flex="1" p={6}>
          <Tabs
            index={statuses.findIndex((s) => s.value === selectedStatus)}
            onChange={(index) => setSelectedStatus(statuses[index].value)}
            variant="enclosed"
          >
            <TabList>
              {statuses.map((status) => (
                <Tab key={status.value}>{status.label}</Tab>
              ))}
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
                />
              ))}
            </SimpleGrid>
          )}
        </Box>
      </Flex>
    </Flex>
  );
}
