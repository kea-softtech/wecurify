"use Client";
import { useState } from "react";
import { Button, Box, Text } from "@chakra-ui/react";
import EducationModal from "./modalbox/educationmodal";
interface DoctorProps {
  doctorId: string;
  data?: () => void;
}

export default function DoctorEducationScreen({ doctorId, data }: DoctorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Box p={6}>
      <Text fontSize="lg" mb={4}>
        Add your education
      </Text>

      <Button colorScheme="blue" onClick={() => setIsOpen(true)}>
        Add
      </Button>

      <Button ml={3} variant="outline">
        Next
      </Button>

      <EducationModal
        doctorId={doctorId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </Box>
  );
}
