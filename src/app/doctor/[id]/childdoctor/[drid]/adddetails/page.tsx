"use client";

import DoctorDetails from "@/src/doctor/adddetails";
import { Box, Flex } from "@chakra-ui/react";
import { useParams } from "next/navigation";

export default function AddDetails() {
  const params = useParams();
  const doctorId = params?.drid as string;

  return (
    <Flex minH="100vh" maxW="100vw">
      <Box w="100%" p={6}>
        <DoctorDetails doctorId={doctorId} />
      </Box>
    </Flex>
  );
}
