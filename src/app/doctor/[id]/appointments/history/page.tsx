"use client";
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
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";

export default function AppointmentsHistoryPage() {
  const params = useParams();
  const doctorId = params?.id as string;
  const router = useRouter();

  return (
    <Flex minH="100vh" direction="column">
      {/* Top Navbar */}
      <MainNav title="Appointments History" />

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
                <Text color="gray.500">Appointments are not Available</Text>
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
