"use client";
import { useHeader } from "@/src/component/ui/headercontext";
import MainNav from "@/src/component/ui/mainNav";
import Sidebar from "@/src/component/ui/sidebar";
import {
  Box,
  Flex,
  Heading,
  Button,
  Select,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function TouristAppointment() {
  const params = useParams();
  const doctorId = params?.id as string;
  const router = useRouter();
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "Tourist Appointments",
      actions: [
        {
          label: "Add Activity",
        },
        {
          label: "Add Package Plan",
        },
        {
          label: "Add Tourism Package",
        },
      ],
    });
  }, []);

  return (
    <Flex minH="100vh" direction="column">
      {/* <MainNav
        title="Tourist Appointments"
        rightContent={
          <Flex gap={3}>
            <Button
              colorScheme="app.primary"
              size="sm"
              border="1px solid white"
              borderRadius="md"
              px={6}
              fontWeight="semibold"
              _hover={{ bg: "blue.600" }}
              //   onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
            >
              Add Activities
            </Button>
            <Button
              colorScheme="app.primary"
              size="sm"
              border="1px solid white"
              borderRadius="md"
              px={6}
              fontWeight="semibold"
              _hover={{ bg: "blue.600" }}
              //   onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
            >
              Package Plans
            </Button>
            <Button
              colorScheme="app.primary"
              size="sm"
              border="1px solid white"
              borderRadius="md"
              px={6}
              fontWeight="semibold"
              _hover={{ bg: "blue.600" }}
              //   onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
            >
              Add Tourism Package
            </Button>
          </Flex>
        }
      /> */}

      <Flex flex="1">
        {/* //
        <Sidebar doctorId={doctorId} /> */}
        <Box flex="1" p={6}>
          <Tabs variant="enclosed" colorScheme="blue">
            <TabList>
              <Tab>TOURISM PACKAGES</Tab>
              <Tab>TOURIST APPOINTMENT</Tab>
              <Tab>PACKAGE PLANS</Tab>
              <Tab>ALL ACTIVITIES</Tab>
            </TabList>

            <TabPanels>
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
