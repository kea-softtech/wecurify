"use client";

import { updateAppointmentStatus } from "@/src/app/api/clinicapi";
import {
  createConsultation,
  getConsultationByAppointment,
} from "@/src/app/api/consultationapi";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ConsultationContainer from "./mainconsultation";

export default function DoctorConsultation() {
  const searchParams = useSearchParams();
  const clinicId = searchParams.get("cId");
  const appointmentId = searchParams.get("aptId") ?? "";
  console.log("clinicId:", clinicId);
  console.log("appointmentId:", appointmentId);
  const [consultationId, setConsultationId] = useState("");

  console.log("consultationId======>>>>>>",consultationId)
  

  const initializeConsultation = async () => {
    try {
      if (!appointmentId) return;

      console.log("step 1-----------")
      const existing = await getConsultationByAppointment(appointmentId);
      console.log("Existing consultation----------:", existing);

      if (existing.data?.length > 0) {
        setConsultationId(existing.data[0].id);
        return;
      }
      console.log("step 2-----------")
      const created = await createConsultation({
        appointmentId,
      });

      console.log("Consultation created:", created);

      console.log("step 3-----------")
      const res = await updateAppointmentStatus("INCOMPLETE", appointmentId);

      console.log("Appointment updated:", res);

      setConsultationId(created.data.id);
    } catch (err) {
      console.error(err);
    }
  };
 useEffect(() => {
    if (!appointmentId) return;
    initializeConsultation();
  }, [appointmentId]);
  return (
    <>
      <ConsultationContainer
        clinicId={clinicId || ""}
        consultationId={consultationId}
        appointmentId={appointmentId}
      />
    </>
  );
}
