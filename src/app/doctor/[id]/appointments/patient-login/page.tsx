"use client";
import DoctorClinicList from "@/src/component/lists/doctorClinicList";
import LoginPage from "@/src/component/ui/login";
import { useParams } from "next/navigation";
import React from "react";

const DoctorBookAppointmentPage = () => {
  const params = useParams();
  const docId = params.id as string;
  const pId = params.patientId as string;
  return (
    <>
      <LoginPage role="patient" doctorId={docId} />
      {/* <DoctorClinicList dId={docId} pId={pId} /> */}
    </>
  );
};

export default DoctorBookAppointmentPage;
