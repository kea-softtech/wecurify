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

import { insertWork } from "@/src/app/api/labworkapi";
import { Work } from "../interfaces/wecurify";

type AddWorkModalProps = {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
};

export default function AddWorkModal({
  isOpen,
  onClose,
  doctorId,
}: AddWorkModalProps) {
  const toast = useToast();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Work>({
    workType: "",
    workPrice: "",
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

      await insertWork(formData);

      toast({
        title: "Work added successfully",
        status: "success",
        position: "top-right",
        duration: 3000,
      });

      // RESET FORM

      setFormData({
        workType: "",
        workPrice: "",
        doctorId,
      });

      onClose();
    } catch (error) {
      console.log(error);

      toast({
        title: "Failed to add work",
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

      <ModalContent maxW="500px" borderRadius="6px" overflow="hidden">
        {/* Header */}

        <ModalHeader
          bg="gray.50"
          fontSize="38px"
          fontWeight="600"
          color="gray.700"
          py={5}
        >
          Add Work
        </ModalHeader>

        <ModalCloseButton mt={3} />

        {/* Body */}

        <ModalBody py={6}>
          <VStack spacing={5} align="stretch">
            {/* Work Type */}

            <FormControl isRequired>
              <FormLabel fontWeight="600" color="gray.700" mb={2}>
                Work Type
              </FormLabel>

              <Input
                name="workType"
                value={formData.workType}
                onChange={handleChange}
                placeholder="Work type"
                h="42px"
                borderColor="blue.400"
                focusBorderColor="blue.500"
              />
            </FormControl>

            {/* Price */}

            <FormControl isRequired>
              <FormLabel fontWeight="600" color="gray.700" mb={2}>
                Work Type Price
              </FormLabel>

              <Input
                name="workPrice"
                value={formData.workPrice}
                onChange={handleChange}
                placeholder="Price"
                type="number"
                h="42px"
                borderColor="blue.400"
                focusBorderColor="blue.500"
              />
            </FormControl>

            {/* Button */}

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
