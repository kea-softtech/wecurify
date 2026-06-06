/* eslint-disable @typescript-eslint/no-explicit-any */
"use Client";
import { getDegree, getSpecialization } from "@/src/app/api/doctorapi";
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
  Select,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EducationModal({
  isOpen,
  onClose,
}: EducationModalProps) {
  const [degrees, setDegrees] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  useEffect(() => {
    getDegree()
      .then((data) => {
        console.log("Fetched Degrees:", data);
        setDegrees(data.data);
      })
      .catch((error) => {
        console.error("Error fetching degrees:", error);
      });
    getSpecialization()
      .then((data) => {
        console.log("Fetched Specializations:", data);
        setSpecializations(data.data);
      })
      .catch((error) => {
        console.error("Error fetching specializations:", error);
      });
  }, [isOpen]);
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Education</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={4}>
            <FormLabel>Doctor Degree</FormLabel>
            <Select placeholder="Select Degree">
              {degrees.map((degree: any) => (
                <option key={degree.id} value={degree.name}>
                  {degree.name}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Specialization</FormLabel>
            <Select placeholder="Select Specialization">
              {specializations.map((specialization: any) => (
                <option
                  key={specialization.id}
                  value={specialization.specialization}
                >
                  {specialization.specialization}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Doctor College/University</FormLabel>
            <Input placeholder="Enter College/University" />
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Completion Year</FormLabel>
            <Select placeholder="Select Year">
              {Array.from({ length: 30 }, (_, i) => {
                const year = 2000 + i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </Select>
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="blue" mr={3}>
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
