"use client";
import { addMedicine } from "@/src/app/api/doctorapi";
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

interface MedicineModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
  onSuccess?: () => void;
}

export default function MedicineModal({
  isOpen,
  onClose,
  doctorId,
  onSuccess,
}: MedicineModalProps) {
  const [medicine, setMedicine] = useState({
    name: "",
    mg: "",
  });
  const toast = useToast();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMedicine({
      ...medicine,
      [e.target.name]:
        e.target.name === "mg" ? Number(e.target.value) : e.target.value,
    });
  };
  const handleSave = async () => {
    try {
      const payload = {
        name: medicine.name,
        mg: Number(medicine.mg),
        doctorId,
      };
      await addMedicine(payload);
      toast({
        description: "Medicine added",
        duration: 3000,
        status: "success",
        position: "top-right",
      });
      onSuccess?.();
      onClose();
      setMedicine({ name: "", mg: "" });
    } catch (error) {
      console.error("Error saving medicine:", error);
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Medicine</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={4}>
            <FormLabel>Medicine Name</FormLabel>
            <Input
              placeholder="Enter Medicine Name"
              name="name"
              value={medicine.name}
              onChange={handleChange}
            />
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>MG</FormLabel>
            <Input
              placeholder="Enter Mg"
              name="mg"
              type="number"
              value={medicine.mg}
              onChange={handleChange}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button onClick={handleSave} colorScheme="blue" mr={3}>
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
