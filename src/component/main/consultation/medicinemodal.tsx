"use client";

import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  Input,
  Select,
  Textarea,
  Checkbox,
  Grid,
  GridItem,
  Box,
  Text,
  HStack,
  VStack,
} from "@chakra-ui/react";
import { getDocotorMedicine } from "@/src/app/api/medicineapi";
import { AddMedicine } from "../../interfaces/wecurify";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
  onSave: (medicine: {
    medicineId: string;
    medicineName: string;
    take: string;
    duration: string;
    mg: string;
    note: string;
    frequency: {
      morning: boolean;
      afternoon: boolean;
      evening: boolean;
      night: boolean;
    };
  }) => Promise<void>;
  onSuccess: () => Promise<void>;
}

const defaultMedicine = {
  name: "",
  take: "",
  duration: "",
  mg: "",
  note: "",
  frequency: {
    morning: false,
    afternoon: false,
    evening: false,
    night: false,
  },
};

const MedicinesModal = ({
  isOpen,
  onClose,
  doctorId,
  onSave,
  onSuccess,
}: Props) => {
  const [data, setData] = useState<AddMedicine[]>([]);
  const [selectedMedId, setSelectedMedId] = useState("");
  const [medicine, setMedicine] = useState(defaultMedicine);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await getDocotorMedicine(doctorId);
        setData(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (doctorId) {
      fetchMedicines();
    }
  }, [doctorId]);

  const handleChange = (field: string, value: any) => {
    setMedicine((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFrequency = (key: string, value: boolean) => {
    setMedicine((prev) => ({
      ...prev,
      frequency: {
        ...prev.frequency,
        [key]: value,
      },
    }));
  };

  const handleSave = async () => {
    if (!selectedMedId) {
      alert("Please select medicine");
      return;
    }

    try {
      await onSave({
        medicineId: selectedMedId,
        medicineName: medicine.name,
        take: medicine.take,
        duration: medicine.duration,
        mg: medicine.mg,
        note: medicine.note,
        frequency: medicine.frequency,
      });
      await onSuccess();
      onClose();
      setMedicine(defaultMedicine);
      setSelectedMedId("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" isCentered>
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>Add Medicine</ModalHeader>

        <ModalCloseButton />

        <ModalBody pb={6}>
          <VStack spacing={5} align="stretch">
            <Box>
              <Text mb={1}>Medicine Name</Text>

              <Select
                placeholder="Select Medicine"
                value={selectedMedId}
                onChange={(e) => {
                  const id = e.target.value;

                  setSelectedMedId(id);

                  const med = data.find((item) => item.id === id);

                  if (med) {
                    setMedicine((prev) => ({
                      ...prev,
                      name: med.name,
                    }));
                  }
                }}
              >
                {data.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </Box>

            <Box>
              <Text mb={1}>Take</Text>

              <Select
                placeholder="Select"
                value={medicine.take}
                onChange={(e) => handleChange("take", e.target.value)}
              >
                <option value="Before Meal">Before Meal</option>

                <option value="After Meal">After Meal</option>
              </Select>
            </Box>

            <Grid templateColumns="repeat(2,1fr)" gap={4}>
              <GridItem>
                <Text mb={1}>Duration</Text>

                <Input
                  placeholder="5 Days"
                  value={medicine.duration}
                  onChange={(e) => handleChange("duration", e.target.value)}
                />
              </GridItem>

              <GridItem>
                <Text mb={1}>MG</Text>

                <Input
                  placeholder="500"
                  value={medicine.mg}
                  onChange={(e) => handleChange("mg", e.target.value)}
                />
              </GridItem>
            </Grid>

            <Box>
              <Text mb={1}>Note</Text>

              <Textarea
                placeholder="Optional"
                value={medicine.note}
                onChange={(e) => handleChange("note", e.target.value)}
              />
            </Box>

            <Box>
              <Text mb={2}>Frequency</Text>

              <HStack spacing={6}>
                <Checkbox
                  isChecked={medicine.frequency.morning}
                  onChange={(e) => handleFrequency("morning", e.target.checked)}
                >
                  Morning
                </Checkbox>

                <Checkbox
                  isChecked={medicine.frequency.afternoon}
                  onChange={(e) =>
                    handleFrequency("afternoon", e.target.checked)
                  }
                >
                  Afternoon
                </Checkbox>

                <Checkbox
                  isChecked={medicine.frequency.evening}
                  onChange={(e) => handleFrequency("evening", e.target.checked)}
                >
                  Evening
                </Checkbox>

                <Checkbox
                  isChecked={medicine.frequency.night}
                  onChange={(e) => handleFrequency("night", e.target.checked)}
                >
                  Night
                </Checkbox>
              </HStack>
            </Box>

            <Button colorScheme="blue" onClick={handleSave}>
              Add Medicine
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default MedicinesModal;
