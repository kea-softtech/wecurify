"use client";
import DoctorClinicList from "@/src/component/lists/doctorClinicList";
import { useParams } from "next/navigation";
import React from "react";

const page = () => {
  const params = useParams();
  const docId = params.id as string;
  const pId = params.patientId as string;
  return (
    <>
      <DoctorClinicList dId={docId} pId={pId} />
    </>
  );
};

export default page;
