"use client";

import AssistantForm from "@/src/component/assistant/AssistantForm";
import { useParams } from "next/navigation";

export default function EditAssistantPage() {
  const params = useParams();
  const assistantId = params.assistantId as string;
  return <AssistantForm mode="edit" assistantId={assistantId} />;
}
