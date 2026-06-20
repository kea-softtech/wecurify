"use client";
import ClinicList from "@/src/component/lists/cliniclist";
import { useParams } from "next/navigation";
import React from "react";

const ClinicListPage = () => {
  const params = useParams();
  const id = params.id as string;
  return (
    <>
      <ClinicList doctorId={id} />
    </>
  );
};

export default ClinicListPage;
