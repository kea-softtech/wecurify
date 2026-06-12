"use client";

import { useState } from "react";
import {
  Box,
  Flex,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Button,
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import DoctorDetails from "@/src/doctor/adddetails";
import DoctorEducationScreen from "@/src/doctor/education";
import DoctorExperienceScreen from "@/src/doctor/experience";
import DoctorTreatmentScreen from "@/src/doctor/treatment";
import AddMedicineScreen from "@/src/doctor/addmedicine";
import Sidebar from "@/src/component/ui/sidebar";
import MainNav from "@/src/component/ui/mainNav";
import { ArrowLeftIcon } from "@chakra-ui/icons";
import AddClinicPage from "../clinic/add/page";
import MedicineList from "@/src/component/lists/medicinelist";
import TreatmentList from "@/src/component/lists/treatmentlist";
import DoctorEducationList from "@/src/component/lists/educationlist";
import ExperienceList from "@/src/component/lists/experiencelist";
import ClinicList from "@/src/component/lists/cliniclist";

export default function EditDoctor() {
  const params = useParams();
  const router = useRouter();
  const doctorId = params?.id as string;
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
    <Flex minH="100vh" maxW="100vw">
      {/* <MainNav
        title="Doctor Information"
        leftContent={
          <Box
            as="span"
            cursor="pointer"
            onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
            _hover={{ color: "blue.500" }}
          >
            <ArrowLeftIcon boxSize={5} />
          </Box>
        }
        rightContent={
          <Button
            colorScheme="app.primary"
            size="sm"
            border="1px solid white"
            borderRadius="md"
            px={6}
            fontWeight="semibold"
            _hover={{ bg: "blue.600" }}
            onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
          >
            Done
          </Button>
        }
      /> */}
      <Box w="100%" p={6}>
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
              {/* <DoctorEducationScreen
                data={goToExperience}
                doctorId={doctorId}
              /> */}
              <DoctorEducationList docId={doctorId} />
            </TabPanel>

            <TabPanel>
              {/* <DoctorExperienceScreen
                data={goToTreatment}
                doctorId={doctorId}
              /> */}
              <ExperienceList docId={doctorId} />
            </TabPanel>
            <TabPanel>
              <ClinicList doctorId={doctorId} />
            </TabPanel>
            <TabPanel>
              {/* <DoctorTreatmentScreen data={goToMedicine} doctorId={doctorId} /> */}
              <TreatmentList docId={doctorId} />
            </TabPanel>
            <TabPanel>
              {/* <AddMedicineScreen doctorId={doctorId} /> */}
              <MedicineList docId={doctorId} />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Flex>
  );
}
