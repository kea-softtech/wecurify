"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  useDisclosure,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  IconButton,
} from "@chakra-ui/react";
import { DeleteIcon } from "@chakra-ui/icons";
import MedicinesModal from "./medicinemodal";
import {
  createConsultationMedicine,
  getConsultationMedicine,
} from "@/src/app/api/consultationapi";

import DataTable from "../../ui/table";
import {
  ConsultationMedicineIB,
  MedicineItem,
} from "../../interfaces/wecurify";

interface Props {
  doctorId: string;
  consultationId?: string;
}

export default function MedicinesTab({ doctorId, consultationId }: Props) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  console.log("doctorId, consultationId", doctorId, consultationId);
  const [medicineList, setMedicineList] = useState<MedicineItem[]>([]);
  const [data, setData] = useState<ConsultationMedicineIB[]>([]);
  const [loading, setLoading] = useState(true);
  const fetchMedicines = async () => {
    if (!consultationId) return;

    try {
      setLoading(true);
      const res = await getConsultationMedicine(consultationId!);
      const formatData = res.data.map((med: ConsultationMedicineIB) => ({
        ...med,
        medicine: med.medicine?.name,
        instruction: med.instructions?.split(" - ")[0],
        duration: med.duration,
        dosage: med.dosage,
        frequency: med.frequency,
      }));
      setData(formatData);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, [consultationId]);

  const handleAddMedicine = async (medicine: MedicineItem) => {
    if (!consultationId) return;

    const frequency = [
      medicine.frequency.morning && "Morning",
      medicine.frequency.afternoon && "Afternoon",
      medicine.frequency.evening && "Evening",
      medicine.frequency.night && "Night",
    ]
      .filter(Boolean)
      .join(", ");

    try {
      await createConsultationMedicine({
        consultationId,
        medicineId: medicine.medicineId,
        dosage: medicine.mg,
        frequency,
        duration: medicine.duration,
        instructions: `${medicine.take}${medicine.note ? ` - ${medicine.note}` : ""}`,
      });

      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const removeMedicine = (index: number) => {
    setMedicineList((prev) => prev.filter((_, i) => i !== index));
  };

  const column = [
    { key: "medicine", header: "Medicine" },
    { key: "instruction", header: "Instructions" },
    { key: "duration", header: "Duration" },
    { key: "dosage", header: "Dosage" },
    { key: "frequency", header: "Frequnecy" },
  ];
  return (
    <>
      <MedicinesModal
        isOpen={isOpen}
        onClose={onClose}
        doctorId={doctorId}
        onSave={handleAddMedicine}
        onSuccess={fetchMedicines}
      />

      <DataTable
        loading={loading}
        data={data}
        columns={column}
        title="Prescription"
        addButton={{ label: "Add Medicine", onClick: onOpen }}
      />
    </>
  );
}
