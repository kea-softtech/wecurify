"use client";

import { addExperience } from "@/src/app/api/doctorapi";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Textarea,
} from "@chakra-ui/react";
import { useState } from "react";

interface ExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
}

export default function ExperienceModal({
  isOpen,
  onClose,
  doctorId,
}: ExperienceModalProps) {
  const [experience, setExperience] = useState({
    doctorId: doctorId,
    startYear: "",
    endYear: "",
    clinic: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExperience({ ...experience, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const response = await addExperience(doctorId, experience);
      onClose();
    } catch (error) {
      console.error("Error saving experience:", error);
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent borderRadius="2xl">
          <ModalHeader>Add Experience</ModalHeader>
          <ModalBody>
            <FormControl mb={4}>
              <FormLabel>Start Year</FormLabel>
              <Input
                type="date"
                name="startYear"
                value={experience.startYear}
                onChange={handleChange}
              />
            </FormControl>

            <FormControl mb={4}>
              <FormLabel>End Year</FormLabel>
              <Input
                type="date"
                name="endYear"
                value={experience.endYear}
                onChange={handleChange}
              />
            </FormControl>

            <FormControl mb={4}>
              <FormLabel>Clinic/Hospital Name</FormLabel>
              <Input
                type="text"
                name="clinic"
                value={experience.clinic}
                onChange={handleChange}
              />
            </FormControl>

            <FormControl mb={4}>
              <FormLabel>Description</FormLabel>
              <Textarea
                name="description"
                value={experience.description}
                onChange={(e) =>
                  setExperience({ ...experience, description: e.target.value })
                }
                placeholder="Enter details about your experience"
                resize="vertical"
              />
            </FormControl>
          </ModalBody>

          <ModalFooter gap={3}>
            <Button colorScheme="blue" onClick={handleSave}>
              Save
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
