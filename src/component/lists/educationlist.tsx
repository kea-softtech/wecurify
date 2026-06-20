"use client";
import React, { useEffect, useState } from "react";
import { EducationIB, Education } from "../constants/wecurify";
import DataTable from "../ui/table";
import EducationModal from "@/src/doctor/modalbox/educationmodal";
import { deleteEducation, getDoctorEducation } from "@/src/app/api/doctorapi";
import { useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Education, EducationIB } from "../constants/wecurify";
import DataTable from "../ui/table";
interface props {
  docId: string;
}
const DoctorEducationList = ({ docId }: props) => {
  const [data, setData] = useState<EducationIB[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetch();
  }, []);

  const fetch = async () => {
    try {
      setLoading(true);
      const res = await getDoctorEducation(docId);
      const formatData: [] = res.data.map((edu: Education) => ({
        ...edu,
        degree: edu.degree?.name,
        specialization: edu.specialization?.specialization,
      }));
      console.log(formatData);
      setData(formatData);
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsOpen(true);
    FetchExperience();
=======
    fetch();
  }, []);

  const fetch = async () => {
    try {
      setLoading(true);
      const res = await getDoctorEducation(docId);
      const formatData: [] = res.data.map((edu: Education) => ({
        ...edu,
        degree: edu.degree?.name,
        specialization: edu.specialization?.specialization,
      }));
      console.log(formatData);
      setData(formatData);
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsOpen(true);
    fetch();
>>>>>>> 6515a7e (Initial import)
  };

  const handleDelete = async (row: Education) => {
    try {
      await deleteEducation(row.id);
      toast({
        description: "Medicine deleted",
        duration: 3000,
        status: "success",
        position: "top-right",
      });
      fetch;
    } catch (error) {
      console.log(error);
    }
  };
  const column = [
    { key: "degree", header: "Degree" },
    { key: "specialization", header: "Specialization" },
    { key: "college", header: "University" },
    { key: "completionYear", header: "Completion Year" },
  ];

  return (
    <>
      <DataTable
        title={"Education List"}
        loading={loading}
        columns={column}
        data={data}
        addButton={{ label: "Add Education", onClick: handleAdd }}
        onDelete={handleDelete}
      />
      <EducationModal
        doctorId={docId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export default DoctorEducationList;
