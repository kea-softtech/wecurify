"use client";
import { useState } from "react";
import { Button, Box, Text } from "@chakra-ui/react";
import MedicineModal from "./modalbox/medicinemodal";
interface AddMedicineProps {
  doctorId: string;
}

export default function AddMedicineScreen({
  doctorId,
}: AddMedicineProps) {
  const [isOpen, setIsOpen] = useState(false);
  console.log("Doctor ID in Treatment Screen:", doctorId);
  return (
    <Box p={6}>
      <Text fontSize="lg" mb={4}>
        Add your Medicine
      </Text>

      <Button colorScheme="blue" onClick={() => setIsOpen(true)}>
        Add Medicine
      </Button>

      <MedicineModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Box>
  );
}
