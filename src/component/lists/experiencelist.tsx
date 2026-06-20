"use client";
import React, { useEffect, useState } from "react";
import { ExperienceIB, formatDate } from "../constants/wecurify";
import DataTable from "../ui/table";
import { deleteExperience, getDoctorExperience } from "@/src/app/api/doctorapi";
import { useToast } from "@chakra-ui/react";
import ExperienceModal from "@/src/doctor/modalbox/experiencemodal";
interface props {
  docId: string;
}
const ExperienceList = ({ docId }: props) => {
  const [data, setData] = useState<ExperienceIB[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toast = useToast();

  const fetchExperience = async () => {
    try {
      setLoading(true);
      const res = await getDoctorExperience(docId);
      const formatData: ExperienceIB[] = res.data.map((exp: ExperienceIB) => ({
        ...exp,
        startYear: formatDate(exp.startYear),
        endYear: formatDate(exp.endYear),
        description: exp.description || "N/A",
      }));
      setData(formatData);
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadExperience = async () => {
      await fetchExperience();
    };

    void loadExperience();
  }, [docId]);

  const handleAdd = () => {
    setIsOpen(true);
    fetchExperience();
  };

  const handleDelete = async (row: ExperienceIB) => {
    try {
      await deleteExperience(row.id);
      toast({
        description: "Medicine deleted",
        duration: 3000,
        status: "success",
        position: "top-right",
      });
      fetchExperience();
    } catch (error) {
      console.log(error);
    }
  };
  const column = [
    { key: "startYear", header: "Start Year" },
    { key: "endYear", header: "End Year" },
    { key: "clinic", header: "Hospital/Clinic" },
    { key: "description", header: "Description" },
  ];

  return (
    <>
      <DataTable
        title={"Experience List"}
        loading={loading}
        columns={column}
        data={data}
        addButton={{ label: "Add Experience", onClick: handleAdd }}
        onDelete={handleDelete}
      />

      <ExperienceModal
        doctorId={docId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export default ExperienceList;
