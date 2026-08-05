"use client";
import {
  deleteTreatment,
  getDoctorTreatment,
} from "@/src/app/api/treatmentapi";
import TreatmentModal from "@/src/doctor/modalbox/treatmentmodal";
import { useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { TreatmentIB } from "../interfaces/wecurify";
import DataTable from "../ui/table";

interface props {
  docId: string;
}
const TreatmentList = ({ docId }: props) => {
  const [data, setData] = useState<TreatmentIB[]>([]);
  const [loading, setLoading] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetch();
  }, []);
  const fetch = async () => {
    try {
      const res = await getDoctorTreatment(docId);
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const column = [
    { key: "name", header: "Treatment Name" },
    { key: "fees", header: "Fees" },
  ];

  const handleAdd = () => {
    setIsOpen(true);
    fetch();
  };

  const handleDelete = async (row: TreatmentIB) => {
    try {
      await deleteTreatment(row.id);
      toast({
        description: "Treatment deleted",
        duration: 3000,
        status: "success",
        position: "top-right",
      });
      fetch();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <DataTable
        title={"Medicine List"}
        loading={loading}
        columns={column}
        data={data}
        addButton={{ label: "Add Treatment", onClick: handleAdd }}
        onDelete={handleDelete}
      />
      <TreatmentModal
        doctorId={docId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSuccess={() => {
          fetch();
          setIsOpen(false);
        }}
      />
    </>
  );
};

export default TreatmentList;
