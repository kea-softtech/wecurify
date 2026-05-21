"use client";

import { useState } from "react";
import {
  Box,
  Flex,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Heading,
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import DoctorDetails from "@/src/doctor/adddetails";

export default function EditDoctor() {
  const params = useParams();
  const router = useRouter();
  const doctorId = params?.doctorId as string;

  const [tabValue, setTabValue] = useState(0);

  const handleChange = (index: number) => {
    setTabValue(index);
  };

  const goToEducation = () => setTabValue(1);
  const goToExperience = () => setTabValue(2);
  const goToClinic = () => setTabValue(3);
  const goToTreatment = () => setTabValue(4);
  const goToMedicine = () => setTabValue(5);

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Top Navigation */}
      <Flex
        as="nav"
        justify="space-between"
        align="center"
        bg="white"
        px={6}
        py={4}
        boxShadow="sm"
      >
        <Button
          variant="ghost"
          onClick={() => router.push(`/profile/${doctorId}`)}
          leftIcon={<i className="arrow_back backArrow" />}
        >
          Back
        </Button>

        <Heading size="md">Doctor Information</Heading>

        <Button
          colorScheme="blue"
          onClick={() => router.push(`/profile/${doctorId}`)}
        >
          Done
        </Button>
      </Flex>

      <Flex>
        {/* Sidebar */}
        <Box w="84%" p={6}>
          <Tabs
            index={tabValue}
            onChange={handleChange}
            variant="enclosed"
            colorScheme="blue"
          >
            <TabList>
              <Tab>Personal Information</Tab>
              <Tab>Educational Details</Tab>
              <Tab>Professional Experience</Tab>
              <Tab>Clinic</Tab>
              <Tab>Treatment</Tab>
              <Tab>Medicine</Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <DoctorDetails data={goToEducation} doctorId={doctorId} />
              </TabPanel>

              <TabPanel>
                {/* <DoctorEducation data={goToExperience} doctorId={doctorId} /> */}
              </TabPanel>

              <TabPanel>
                {/* <DoctorProfessionalExperience data={goToClinic} doctorId={doctorId} /> */}
              </TabPanel>

              <TabPanel>
                {/* <AddDoctorClinicInfo data={goToTreatment} doctorId={doctorId} /> */}
              </TabPanel>

              <TabPanel>
                {/* <AddTreatment data={goToMedicine} doctorId={doctorId} /> */}
              </TabPanel>

              <TabPanel>{/* <AddMedicine doctorId={doctorId} /> */}</TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Flex>
    </Box>
  );
}
