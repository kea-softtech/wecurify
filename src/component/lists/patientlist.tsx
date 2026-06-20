"use client";
import React, { useEffect, useState } from "react";
import { PatientPayload } from "../constants/wecurify";
import { getAllPatients } from "@/src/app/api/patientApi";
import DataTable from "../ui/table";

const PatientList = () => {
  const [patients, setPatients] = useState<PatientPayload[]>([]);

  useEffect(() => {
    fetch();
  }, []);
  const fetch = async () => {
    try {
      const res = await getAllPatients();
      console.log(res);
      setPatients(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const columns = [
    { key: "fullName", header: "Name" },
    { key: "age", header: "Age" },
    { key: "mobile", header: "Mobile" },
  ];
  return (
    <>
      <DataTable title={"Patients List"} columns={columns} data={patients} />
    </>
  );
};

export default PatientList;
