import DoctorDetails from "@/src/doctor/adddetails";
import { Box, Tabs, TabList, Tab, TabPanels, TabPanel } from "@chakra-ui/react";
import React, { useState } from "react";
import ClinicList from "../../lists/cliniclist";
import DoctorEducationList from "../../lists/educationlist";
import ExperienceList from "../../lists/experiencelist";
import MedicineList from "../../lists/medicinelist";
import TreatmentList from "../../lists/treatmentlist";
import { useParams, useRouter } from "next/navigation";
import GeneralInfo from "../appointment/generalinfo";

const ConsultationContainer = () => {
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
    <>
      <Box w="100%" p={6}>
        <Tabs
          index={tabValue}
          onChange={handleChange}
          variant="enclosed"
          colorScheme="blue"
        >
          <TabList>
            <Tab>General Information</Tab>
            <Tab>Educational Details</Tab>
            <Tab>Professional Experience</Tab>
            <Tab>Clinic</Tab>
            <Tab>Treatment</Tab>
            <Tab>Medicine</Tab>
          </TabList>

          <TabPanels>
            <TabPanel>
              <GeneralInfo />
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
    </>
  );
};

export default ConsultationContainer;
