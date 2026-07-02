"use client";
import AssistantList from "@/src/app/assistant/assistantlist";
import { useParams } from "next/navigation";

export default function DoctorList() {
  const params = useParams();
  const doctorId = params.id as string;
  
  return <AssistantList doctorId={doctorId} />;
}
