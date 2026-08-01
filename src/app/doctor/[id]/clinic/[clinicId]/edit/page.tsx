// "use client";

// import { getClinicById, updateClinicServices } from "@/src/app/api/clinicapi";
// import { fetchAllServices } from "@/src/app/api/servicesapi";
// import ClinicSchedule from "@/src/component/main/clinic/clinicschedule";
// import ClinicServices from "@/src/component/main/clinic/clinicservice";
// import ClinicInfo from "@/src/component/main/clinic/generalinfo";
// import { ClinicResponse } from "@/src/component/main/clinicedit";
// import { Service } from "@/src/generated/prisma/client";
// import { Box, Grid, useToast } from "@chakra-ui/react";

// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";

// const EditClinicPage = () => {
//   const [clinic, setClinic] = useState<ClinicResponse | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [service, setServices] = useState<Service[]>([]);
//   console.log(service);
//   const params = useParams();
//   const toast = useToast();
//   const clinicId = params.clinicId as string;

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const [data, services] = await Promise.all([
//           getClinicById(clinicId),
//           fetchAllServices(),
//         ]);

//         setClinic(data.data);

//         setServices(services.data);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (clinicId) loadData();
//   }, [clinicId]);

//   const handleUpdateServices = async (serviceIds: string[]) => {
//     try {
//       await updateClinicServices(clinicId, serviceIds);

//       toast({
//         title: "Services updated successfully",
//         status: "success",
//       });
//     } catch (error) {
//       console.error(error);

//       toast({
//         title: "Failed to update services",
//         status: "error",
//       });
//     }
//   };

//   return (
//     <>
//       <Box overflow={"auto"} maxH={"100vh"}>
//         <Grid gap={6} p={6} bg="gray.50" minH="100vh">
//           {/* TOP ROW */}
//           <Grid
//             templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
//             gap={6}
//             alignItems="stretch"
//           >
//             <ClinicInfo clinic={clinic} />

//             <ClinicServices
//               clinic={clinic}
//               services={service}
//               onUpdate={handleUpdateServices}
//             />
//           </Grid>

//           {/* BOTTOM ROW */}
//           <ClinicSchedule clinic={clinic} clinicId={clinicId} />
//         </Grid>
//       </Box>
//     </>
//   );
// };
// export default EditClinicPage;

"use client";

import { Box, Center, Spinner, useToast } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { getClinicById } from "@/src/app/api/clinicapi";
import { fetchAllServices } from "@/src/app/api/servicesapi";

import ClinicForm from "@/src/component/forms/clinicform";
import { ClinicPayload } from "@/src/component/interfaces/wecurify";
import { Service } from "@/src/generated/prisma/client";

const EditClinicPage = () => {
  const params = useParams();
  const toast = useToast();

  const clinicId = params.clinicId as string;
  const doctorId = params.doctorId as string;

  const [loading, setLoading] = useState(true);

  const [clinic, setClinic] = useState<ClinicPayload | null>(null);

  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [clinicRes, servicesRes] = await Promise.all([
          getClinicById(clinicId),
          fetchAllServices(),
        ]);

        const clinicData = clinicRes.data;

        const formData: ClinicPayload = {
          id: clinicData.id,
          clinicName: clinicData.clinicName,
          address: clinicData.address,
          clinicNumber: clinicData.clinicNumber,
          accountNumber: clinicData.accountNumber,
          IFSCcode: clinicData.IFSCcode,
          doctorId: clinicData.doctorId,
          documents: clinicData.document,
          services: clinicData.services.map((item: Service) => item.id),
        };

        setClinic(formData);

        setServices(servicesRes.data);
      } catch (error) {
        console.error(error);

        toast({
          title: "Failed to load clinic.",
          status: "error",
          duration: 3000,
          position: "top-right",
        });
      } finally {
        setLoading(false);
      }
    };

    if (clinicId) {
      loadData();
    }
  }, [clinicId, toast]);

  if (loading) {
    return (
      <Center h="80vh">
        <Spinner size="xl" thickness="4px" color="blue.500" />
      </Center>
    );
  }

  if (!clinic) {
    return <Center h="80vh">Clinic not found.</Center>;
  }

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <ClinicForm
        mode="edit"
        doctorId={doctorId}
        initialData={clinic}
        services={services}
      />
    </Box>
  );
};

export default EditClinicPage;
