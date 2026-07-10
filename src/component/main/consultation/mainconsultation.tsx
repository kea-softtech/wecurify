import {
  Box,
  Button,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import FollowUpTab from "./followuptab";
import GeneralInfo from "./generalinfo";
import MedicinesTab from "./medicinetab";
import PremedicationTab from "./premedicationtab";
import Symptoms from "./symptomstab";
import TestTab from "./testtab";
import TreatmentTab from "./treatmenttab";
import DocumentTab from "./documenttab";
import { Appointment } from "../../constants/summary";
import {
  getAppointmetById,
  updateAppointmentStatus,
} from "@/src/app/api/clinicapi";
import PrescriptionPDF from "./summary";
import { PDFViewer } from "@react-pdf/renderer";

interface props {
  clinicId: string;
  consultationId?: string;
  appointmentId?: string;
}
const ConsultationContainer = ({
  clinicId,
  consultationId,
  appointmentId,
}: props) => {
  const params = useParams();
  const router = useRouter();
  const doctorId = params?.id as string;
  const [tabValue, setTabValue] = useState(0);
  const [apt, setapt] = useState<Appointment>();
  const handleChange = (index: number) => {
    setTabValue(index);
  };

  useEffect(() => {
    const data = async () => {
      try {
        const res = await getAppointmetById(appointmentId!);
        setapt(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    data();
  }, []);
  console.log("ConsultationContainer", consultationId);

  const goToEducation = () => setTabValue(1);
  const goToExperience = () => setTabValue(2);
  const goToClinic = () => setTabValue(3);
  const goToTreatment = () => setTabValue(4);
  const goToMedicine = () => setTabValue(5);
  const handleComplete = async () => {
    try {
      await updateAppointmentStatus("COMPLETED", appointmentId!);
    } catch (error) {
      console.log(error);
    }
  };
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
            <Tab>Symptoms</Tab>
            <Tab>Treatment</Tab>
            <Tab>Medicine</Tab>
            <Tab>Tests</Tab>
            <Tab>Premedication</Tab>
            <Tab>Upload Document</Tab>
            <Tab>Follow Up</Tab>
            <Tab>Summary</Tab>
          </TabList>

          <TabPanels>
            <TabPanel>
              <GeneralInfo />
            </TabPanel>
            <TabPanel>
              <Symptoms consultationId={consultationId} />
            </TabPanel>
            <TabPanel>
              <TreatmentTab
                doctorId={doctorId}
                consultationId={consultationId}
              />
            </TabPanel>
            <TabPanel>
              <MedicinesTab
                doctorId={doctorId}
                consultationId={consultationId}
              />
            </TabPanel>
            <TabPanel>
              <TestTab doctorId={doctorId} consultationId={consultationId} />
            </TabPanel>
            <TabPanel>
              <PremedicationTab consultationId={consultationId} />
            </TabPanel>
            <TabPanel>
              <DocumentTab consultationId={consultationId ?? ""} />
            </TabPanel>

            <TabPanel>
              <FollowUpTab
                doctorId={doctorId}
                clinicId={clinicId}
                appointmentId={appointmentId}
              />
            </TabPanel>
            <TabPanel>
              <Box mt={4} mb={4} display="flex" justifyContent="flex-end">
                <Button colorScheme="blue" onClick={handleComplete}>
                  complete
                </Button>
              </Box>
              {apt ? (
                <PDFViewer width="100%" height="800">
                  <PrescriptionPDF appointment={apt} />
                </PDFViewer>
              ) : null}
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </>
  );
};

export default ConsultationContainer;
