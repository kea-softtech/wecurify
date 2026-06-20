"use client";
import DoctorPractitionarList from "@/src/doctor/childdoctorlist";
import { useParams } from "next/navigation";

export default function DoctorList() {
  const params = useParams();
  const doctorId = params.id as string;
  
  return <DoctorPractitionarList doctorId={doctorId} />;
}
