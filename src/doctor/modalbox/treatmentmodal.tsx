"use client";
import { createTreatment } from "@/src/app/api/doctorapi";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  FormControl,
  FormLabel,
  Input,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";

interface TreatmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
  onSuccess?: () => void;
}

export default function TreatmentModal({
  isOpen,
  onClose,
  doctorId,
  onSuccess,
}: TreatmentModalProps) {
  const [treatment, setTreatment] = useState({
    name: "",
    fees: "",
  });
  const toast = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTreatment({
      ...treatment,
      [e.target.name]: e.target.value,
    });
  };
  const handleSave = async () => {
    try {
      const payload = {
        name: treatment.name,
        fees: Number(treatment.fees),
        doctorId,
      };

      await createTreatment(payload);
      toast({
        description: "Treatment added",
        duration: 3000,
        status: "success",
        position: "top-right",
      });
      setTreatment({
        name: "",
        fees: "",
      });
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error("Error saving treatment:", error);
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Treatment</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={4}>
            <FormLabel>Treatment Name</FormLabel>
            <Input
              placeholder="Enter Treatment Name"
              name="name"
              value={treatment.name}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>Fees</FormLabel>
            <Input
              placeholder="Enter Fees"
              name="fees"
              value={treatment.fees}
              onChange={handleChange}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="blue" mr={3} onClick={handleSave}>
            Save
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
