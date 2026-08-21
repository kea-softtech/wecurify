"use client";
import DoctorClinicList from "@/src/component/lists/doctorClinicList";
import { useParams } from "next/navigation";

const ClinicList = () => {
  const params = useParams();
  const docId = params.id as string;
  const pId = params.patientId as string;
 
  return (
    <>
      <DoctorClinicList dId={docId} pId={pId} />
    </>
  );
};

export default ClinicList;
