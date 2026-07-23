"use client";

import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";

import { insertLaboratory } from "@/src/app/api/labworkapi";
import { Laboratory } from "../interfaces/wecurify";

type AddLabModalProps = {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
};

export default function AddLabModal({
  isOpen,
  onClose,
  doctorId,
}: AddLabModalProps) {
  const toast = useToast();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Laboratory>({
    labName: "",
    labContact: "",
    doctorId: doctorId,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await insertLaboratory(formData);

      toast({
        title: "Laboratory added successfully",
        status: "success",
        position: "top-right",
        duration: 3000,
      });

      setFormData({
        labContact: "",
        labName: "",
        doctorId,
      });

      onClose();
    } catch (error) {
      console.log(error);

      toast({
        title: "Failed to add laboratory",
        status: "error",
        position: "top-right",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay bg="blackAlpha.600" />

      <ModalContent maxW="500px" borderRadius="6px" px={2} py={2}>
        <ModalHeader fontSize="28px" fontWeight="600" color="gray.700">
          Add Laboratory
        </ModalHeader>

        <ModalCloseButton mt={2} />

        <ModalBody pb={6}>
          <VStack spacing={5} align="stretch">
            <FormControl isRequired>
              <FormLabel fontWeight="600" color="gray.700" mb={2}>
                Lab Name
              </FormLabel>

              <Input
                name="labName"
                value={formData.labName}
                onChange={handleChange}
                placeholder="Lab name"
                h="42px"
                borderColor="blue.400"
                focusBorderColor="blue.500"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontWeight="600" color="gray.700" mb={2}>
                Lab Contact
              </FormLabel>

              <Input
                name="labContact"
                value={formData.labContact}
                onChange={handleChange}
                placeholder="Contact"
                h="42px"
                borderColor="blue.400"
                focusBorderColor="blue.500"
              />
            </FormControl>

            <Button
              alignSelf="flex-end"
              colorScheme="blue"
              px={8}
              onClick={handleSubmit}
              isLoading={loading}
            >
              Add
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
