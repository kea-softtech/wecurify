"use client";
import {
  getClinicAppointmets,
  getDocorClinics,
  getDoctorAppointments,
} from "@/src/app/api/clinicapi";
import {
  Appointment,
  AppointmentIB,
  ClinicPayload,
} from "@/src/component/constants/wecurify";
import ConsultationCard from "@/src/component/ui/consultationcard";
import { useHeader } from "@/src/component/ui/headercontext";
import MainNav from "@/src/component/ui/mainNav";
import Sidebar from "@/src/component/ui/sidebar";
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

  const { setHeader } = useHeader();

  useEffect(() => {
    fetchClinic();
    setHeader({
      title: "Appointment History",
    });
  }, []);
  // useEffect(() => {}, []);

  const fetchClinic = async () => {
    try {
      const res = await getDocorClinics(doctorId);

      const data = await getClinicAppointmets(res.data?.[0]?.id);
      const formattedData: [] = data.data.map((apt: Appointment) => ({
        ...apt,
        clinicName: apt.clinic.clinicName,
        doctorName: apt.doctor.name,
        mobile: apt.patient.mobile,
        name: apt.patient.fullName,
        startTime: apt.slot.startTime,
      }));
      setApt(formattedData);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Flex minH="100vh" direction="column">
      {/* Top Navbar */}

      {/* Layout with Sidebar */}
      <Flex flex="1">
        {/* <Sidebar doctorId={doctorId} /> */}

        {/* Main Content */}
        <Box flex="1" p={6}>
          <Tabs variant="enclosed" colorScheme="blue">
            <TabList>
              <Tab>INPROGRESS</Tab>
              <Tab>INCOMPLETE</Tab>
              <Tab>DUE PAYMENTS</Tab>
              <Tab>CANCELLED</Tab>
              <Tab>COMPLETED</Tab>
            </TabList>

            <TabPanels>
              {/* Each TabPanel can be customized */}
              <TabPanel>
                <Heading size="sm" mb={4}>
                  Inprogress Appointments
                </Heading>
                <Flex gap={6} mb={6}>
                  <Select placeholder="Find Appointments by Clinic">
                    <option>Clinic A</option>
                    <option>Clinic B</option>
                  </Select>
                  <Select placeholder="Find Appointments by Doctor">
                    <option>Dr. Smith</option>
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
