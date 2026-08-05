"use client";

import { getConsultationTreatment } from "@/src/app/api/consultationapi";
import { useDisclosure } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import DataTable from "../../ui/table";
import {
  formatDate,
  type ConsultationTreatmentIB,
} from "../../interfaces/wecurify";
import AddTreatmentModal from "./addtreatmentmodal";

interface props {
  doctorId: string;
  consultationId?: string;
}
export default function TreatmentTab({ doctorId, consultationId }: props) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [data, setData] = useState<ConsultationTreatmentIB[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTreatments = async () => {
    if (!consultationId) return;

    try {
      setLoading(true);
      const res = await getConsultationTreatment(consultationId);
      console.log("res", res.data);
      const formattedData = res.data.map(
        (treatment: ConsultationTreatmentIB) => ({
          ...treatment,
          treatmentname: treatment.treatment?.name,
          docname: treatment.assignedDoctor?.name,
          fee: treatment.treatment?.fees,
          plannedDate: formatDate(treatment.plannedDate),
        }),
      );

      setData(formattedData);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTreatments();
  }, [consultationId]);

  const columns = [
    { key: "treatmentname", header: "Treatment Name" },
    { key: "docname", header: "Doctor Name" },
    { key: "fee", header: "Amount" },
    { key: "plannedDate", header: "Date" },
  ];

  return (
    <>
      <DataTable
        loading={loading}
        columns={columns}
        data={data}
        title="Treatment List"
        addButton={{ label: "Add Treatment", onClick: onOpen }}
      />

      <AddTreatmentModal
        isOpen={isOpen}
        onClose={onClose}
        doctorId={doctorId}
        consultationId={consultationId}
        onSuccess={fetchTreatments}
      />
    </>
  );
}
