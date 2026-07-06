"use client";

import {
  createConsultation,
  getConsultationByAppointment,
} from "@/src/app/api/consultationapi";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ConsultationContainer from "./mainconsultation";
import { updateAppointmentStatus } from "@/src/app/api/clinicapi";

export default function DoctorConsultation() {
  const params = useParams();
  const searchParams = useSearchParams();
  const clinicId = searchParams.get("cId");
  const appointmentId = searchParams.get("aptId") ?? "";

  const [consultationId, setConsultationId] = useState("");
  useEffect(() => {
    if (!appointmentId) return;

    initializeConsultation();
  }, [appointmentId]);

  const initializeConsultation = async () => {
    try {
      if (!appointmentId) return;

      const existing = await getConsultationByAppointment(appointmentId);

      if (existing.data?.length > 0) {
        setConsultationId(existing.data[0].id);
        return;
      }

      const created = await createConsultation({
        appointmentId,
      });

      console.log("Consultation created:", created);

      const res = await updateAppointmentStatus("INCOMPLETE", appointmentId);

      console.log("Appointment updated:", res);

      setConsultationId(created.data.id);
    } catch (err) {
      console.error(err);
    }
  };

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
