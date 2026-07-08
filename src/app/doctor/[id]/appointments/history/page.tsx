"use client";
import {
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
  useEffect(() => {
    fetchClinics();

    setHeader({
      title: "Appointment History",
    });
  }, []);

  const fetchClinics = async () => {
    try {
      const res = await getDocorClinics(doctorId);
      setClinic(res.data);

      // Select first clinic by default
      if (res.data.length > 0) {
        setSelectedClinic(res.data[0].id);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAppointments = async (doctorId: string, status: string) => {
    try {
      const data = await getDoctorAppointmentsWithStatus(doctorId, status);

      const formattedData = data.data.map((apt: Appointment) => ({
        ...apt,
        clinicName: apt.clinic.clinicName,
        doctorName: apt.doctor.name,
        mobile: apt.patient.mobile,
        name: apt.patient.fullName,
        startTime: apt.slot.startTime,
      }));

      setApt(formattedData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!doctorId) return;

    fetchAppointments(doctorId, selectedStatus);
  }, [doctorId, selectedStatus]);
  return (
    <Flex minH="100vh" direction="column">
      {/* Top Navbar */}

      {/* Layout with Sidebar */}
      <Flex flex="1">
        {/* <Sidebar doctorId={doctorId} /> */}
        {/* Main Content */}
        <Box flex="1" p={6}>
          <Tabs onChange={(index) => setSelectedStatus(statuses[index].value)}>
            <TabList>
              {statuses.map((status) => (
                <Tab key={status.value}>{status.label}</Tab>
              ))}
            </TabList>
            <TabPanels>
              {/* Each TabPanel can be customized */}
              <TabPanel>
                <Heading size="sm" mb={4}>
                  Inprogress Appointments
                </Heading>
                <Flex gap={6} mb={6}>
                  <Select
                    placeholder="Find Appointments by Clinic"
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
                    <option>Dr. Smith </option>
                    <option>Dr. Patel</option>
                  </Select>
                </Flex>
                <SimpleGrid>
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
                      />
                    ))}
                  </SimpleGrid>
                </SimpleGrid>
              </TabPanel>

              <TabPanel>
                <Heading size="sm" mb={4}>
                  Incomplete Appointments
                </Heading>
                <Text color="gray.500">Appointments are not Available</Text>
              </TabPanel>

              <TabPanel>
                <Heading size="sm" mb={4}>
                  Due Payments
                </Heading>
                <Text color="gray.500">Appointments are not Available</Text>
              </TabPanel>

              <TabPanel>
                <Heading size="sm" mb={4}>
                  Cancelled Appointments
                </Heading>
                <Text color="gray.500">Appointments are not Available</Text>
              </TabPanel>

              <TabPanel>
                <Heading size="sm" mb={4}>
                  Completed Appointments
                </Heading>
                <Text color="gray.500">Appointments are not Available</Text>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Flex>
    </Flex>
  );
}
