"use client";

import { createConsultationTreatment } from "@/src/app/api/consultationapi";
import { getChildDoctor } from "@/src/app/api/doctorapi";
import { getDoctorTreatment } from "@/src/app/api/treatmentapi";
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
import { Treatment } from "@prisma/client";
import { useEffect, useState } from "react";
import type { Doctor } from "../../interfaces/wecurify";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
  consultationId?: string;
  onSuccess: () => Promise<void>;
}

export default function AddTreatmentModal({
  isOpen,
  onClose,
  doctorId,
  consultationId,
  onSuccess,
}: Props) {
  const [treatment, setTreatment] = useState<Treatment[]>([]);
  const [doctor, setDoctor] = useState<Doctor[]>([]);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState("");
  const [selectedDocotorId, setSelectedDoctorId] = useState("");
  const [plannedDate, setPlannedDate] = useState("");
  useEffect(() => {
    const fetchTreatment = async () => {
      try {
        const res = await getDoctorTreatment(doctorId);
        const docs = await getChildDoctor(doctorId);
        setDoctor(docs.data);
        setTreatment(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (doctorId) {
      fetchTreatment();
    }
  }, [doctorId]);
  const selectedTreatment = treatment.find(
    (item) => item.id === selectedTreatmentId,
  );

  const handleSaveTreatment = async () => {
    try {
      if (!consultationId) {
        alert("Consultation not found");
        return;
      }

      if (!selectedTreatmentId) {
        alert("Please select a treatment");
        return;
      }

    const res=  await createConsultationTreatment({
        consultationId,
        treatmentId: selectedTreatmentId,
        assignedDoctorId: selectedDocotorId || undefined,
        plannedDate: plannedDate ? new Date(plannedDate) : undefined,
      });
    console.log("-------createConsultationTreatment-------------",res)
      await onSuccess();
      onClose();

      setSelectedTreatmentId("");
      setSelectedDoctorId("");
      setPlannedDate("");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Treatment</ModalHeader>
        <ModalCloseButton />

        <ModalBody>
          <FormControl mb={4} isRequired>
            <FormLabel>Treatments</FormLabel>
            <Select
              placeholder="Choose service"
              value={selectedTreatmentId}
              onChange={(e) => setSelectedTreatmentId(e.target.value)}
            >
              {treatment.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Price</FormLabel>
            <Input
              placeholder="fees"
              value={selectedTreatment?.fees ?? ""}
              isReadOnly
            />
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>Select Doctor</FormLabel>
            <Select
              placeholder="Assign Doctor"
              value={selectedDocotorId}
              onChange={(e) => setSelectedDoctorId(e.target.value)}
            >
              {doctor.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel>Plan Date</FormLabel>
            <Input
              type="date"
              value={plannedDate}
              onChange={(e) => setPlannedDate(e.target.value)}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="blue" onClick={handleSaveTreatment}>
            Save Treatment
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
