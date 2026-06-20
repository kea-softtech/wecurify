"use client";

import { getDoctorAppointments } from "@/src/app/api/clinicapi";
import { getDoctor } from "@/src/app/api/doctorapi";
import { Avatar, Box, Divider, SimpleGrid, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

interface DoctorProfileCardProps {
  doctorId: string;
}

interface Doctor {
  name: string;
  appointments: number;
  patients: number;
}

export default function DoctorProfileCard({
  doctorId,
}: DoctorProfileCardProps) {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [apt, setApt] = useState(0);
  // connst[(PatientCard, setspt)];
  useEffect(() => {
    async function fetchDoctor() {
      try {
        const data = await getDoctor(doctorId);
        const adata = await getDoctorAppointments(doctorId);
        setApt(adata?.pagination?.total);
        console.log("Doctor data fetched:", data);
        setDoctor(data.data);
      } catch (err) {
        console.error("Failed to fetch doctor:", err);
      }
    }
    if (doctorId) fetchDoctor();
  }, [doctorId]);

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      p={5}
      textAlign="center"
      minH="420px"
    >
      <Avatar size="xl" name={doctor?.name || "Doctor"} mx="auto" />

      <Text mt={4} fontWeight="700" fontSize="xl">
        {doctor?.name || "Loading..."}
      </Text>

      <Divider my={5} />

      <SimpleGrid columns={2} spacing={3}>
        <Box bg="gray.100" p={4} borderRadius="md">
          <Text fontSize="2xl">{apt}</Text>
          <Text>Appointments</Text>
        </Box>

        <Box bg="gray.100" p={4} borderRadius="md">
          <Text fontSize="2xl">{doctor?.patients ?? "-"}</Text>
          <Text>Total Patients</Text>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
