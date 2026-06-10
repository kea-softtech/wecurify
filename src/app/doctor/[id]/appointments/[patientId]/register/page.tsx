"use client";
import PatientRegistrationForm from "@/src/component/forms/patientRegister";
import { useParams } from "next/navigation";
import React from "react";

const DoctorAddPatientPage = () => {
  const params = useParams();
  const pid = params.patientId as string;
  return (
    <>
      <PatientRegistrationForm patientId={pid} />
    </>
  );
};

export default DoctorAddPatientPage;
