"use client";
import PatientSearch from "@/src/component/main/appointment/patientsearch";
import { useParams } from "next/navigation";
const DoctorBookAppointmentPage = () => {
  const params = useParams();
  const docId = params.id as string;
  const pId = params.patientId as string;
  return (
    <>
      <PatientSearch doctorId={docId} />
    </>
  );
};

export default DoctorBookAppointmentPage;
