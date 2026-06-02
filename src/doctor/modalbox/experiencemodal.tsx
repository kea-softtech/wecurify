"use client";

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
}

export default function ExperienceModal({
  isOpen,
  onClose,
}: ExperienceModalProps) {
  const [experience, setExperience] = useState({
    startYear: "",
    endYear: "",
    clinic: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExperience({ ...experience, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    // API call here
    console.log("Experience data:", experience);
    onClose();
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
                resize="vertical" // allows resizing vertically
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
