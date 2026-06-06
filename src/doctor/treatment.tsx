"use client";
import { useState } from "react";
import { Button, Box, Text } from "@chakra-ui/react";
import TreatmentModal from "./modalbox/treatmentmodal";
interface DoctorTreatmentProps {
  doctorId: string;
  data?: () => void;
}

export default function DoctorTreatmentScreen({
  doctorId,
  data,
}: DoctorTreatmentProps) {
  const [isOpen, setIsOpen] = useState(false);
  console.log("Doctor ID in Treatment Screen:", doctorId);
  return (
    <Box p={6}>
      <Text fontSize="lg" mb={4}>
        Add your Treatment
      </Text>

      <Button colorScheme="blue" onClick={() => setIsOpen(true)}>
        Add
      </Button>

      <Button ml={3} variant="outline">
        Next
      </Button>

      <TreatmentModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Box>
  );
}
