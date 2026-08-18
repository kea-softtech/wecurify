"use client";
import PatientSearch from "@/src/component/main/appointment/patientsearch";
import { useHeader } from "@/src/component/ui/headercontext";
import { useParams } from "next/navigation";
import { useEffect } from "react";
const DoctorBookAppointmentPage = () => {
  const params = useParams();
  const docId = params.id as string;
  const { setHeader } = useHeader();
  useEffect(() => {
    setHeader({
      title: "Search Patient",
    });
  }, []);

  return (
    <>
      <PatientSearch doctorId={docId} />
    </>
  );
};

export default DoctorBookAppointmentPage;
