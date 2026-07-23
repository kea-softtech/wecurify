"use client";
import {
  addEducation,
  getDegree,
  getSpecialization,
} from "@/src/app/api/doctorapi";
import type { EducationForm } from "@/src/component/interfaces/wecurify";
import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
}

export default function EducationModal({
  isOpen,
  onClose,
  doctorId,
}: EducationModalProps) {
  const [degrees, setDegrees] = useState<{ id: string; name: string }[]>([]);
  const [specializations, setSpecializations] = useState<
    { id: string; specialization: string }[]
  >([]);

  const [form, setForm] = useState<EducationForm>({
    doctorId: "",
    degreeId: "",
    specializationId: "",
    college: "",
    completionYear: "",
  });

  useEffect(() => {
    if (isOpen) {
      getDegree()
        .then((data) => setDegrees(data.data))
        .catch((error) => console.error("Error fetching degrees:", error));

      getSpecialization()
        .then((data) => setSpecializations(data.data))
        .catch((error) =>
          console.error("Error fetching specializations:", error),
        );
    }
  }, [isOpen]);

  const handleSave = async () => {
    try {
      const response = await addEducation(doctorId, form);
      console.log("Education saved:", response);
      onClose();
    } catch (error) {
      console.error("Error saving education:", error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Education</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={4}>
            <FormLabel>Doctor Degree</FormLabel>
            <Select
              placeholder="Select Degree"
              value={form.degreeId}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, degreeId: e.target.value }))
              }
            >
              {degrees.map((degree) => (
                <option key={degree.id} value={degree.id}>
                  {degree.name}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Specialization</FormLabel>
            <Select
              placeholder="Select Specialization"
              value={form.specializationId}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  specializationId: e.target.value,
                }))
              }
            >
              {specializations.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.specialization}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Doctor College/University</FormLabel>
            <Input
              placeholder="Enter College/University"
              value={form.college}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, college: e.target.value }))
              }
            />
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Completion Year</FormLabel>
            <Select
              placeholder="Select Year"
              value={form.completionYear}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  completionYear: e.target.value,
                }))
              }
            >
              {Array.from({ length: 30 }, (_, i) => {
                const year = 2000 + i;
                return (
                  <option key={year} value={year.toString()}>
                    {year}
                  </option>
                );
              })}
            </Select>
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
