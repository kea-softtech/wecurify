"use client";

import { getClinicById, updateClinicServices } from "@/src/app/api/clinicapi";
import { fetchAllServices } from "@/src/app/api/servicesapi";
import { ClinicServicesIB } from "@/src/component/constants/wecurify";
import ClinicSchedule from "@/src/component/main/clinic/clinicschedule";
import ClinicServices from "@/src/component/main/clinic/clinicservice";
import ClinicInfo from "@/src/component/main/clinic/generalinfo";
import ClinicEditor, { ClinicResponse } from "@/src/component/main/clinicedit";
import { Box, Grid, useToast, VStack } from "@chakra-ui/react";
import { ClinicService, Service } from "@prisma/client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const EditClinicPage = () => {
  const [clinic, setClinic] = useState<ClinicResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [service, setServices] = useState<Service[]>([]);
  console.log(service);
  const params = useParams();
  const toast = useToast();
  const clinicId = params.clinicId as string;

  useEffect(() => {
    const loadData = async () => {
      try {
        const [data, services] = await Promise.all([
          getClinicById(clinicId),
          fetchAllServices(),
        ]);

        setClinic(data.data);

        setServices(services.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (clinicId) loadData();
  }, [clinicId]);

  const handleUpdateServices = async (serviceIds: string[]) => {
    try {
      await updateClinicServices(clinicId, serviceIds);

      toast({
        title: "Services updated successfully",
        status: "success",
      });
    } catch (error) {
      console.error(error);

      toast({
        title: "Failed to update services",
        status: "error",
      });
    }
  };

  return (
    <>
      <Box overflow={"auto"} maxH={"100vh"}>
        <Grid gap={6} p={6} bg="gray.50" minH="100vh">
          {/* TOP ROW */}
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={6}
            alignItems="stretch"
          >
            <ClinicInfo clinic={clinic} />

            <ClinicServices
              clinic={clinic}
              services={service}
              onUpdate={handleUpdateServices}
            />
          </Grid>

          {/* BOTTOM ROW */}
          <ClinicSchedule clinic={clinic} clinicId={clinicId} />
        </Grid>
      </Box>
    </>
  );
};
export default EditClinicPage;
