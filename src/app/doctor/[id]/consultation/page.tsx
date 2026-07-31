"use client";
import DoctorConsultation from "@/src/component/main/consultation/consultationDoctor";
import { useParams, useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

const ConsultationPage = () => {
  const params = useParams();
  const searchParams = useSearchParams();
  const clinicId = searchParams.get("cId");
  const appointmentId = searchParams.get("aptId") ?? "";
  return (
    <>
      <Suspense fallback={<div>loading...</div>}>
        <DoctorConsultation />
      </Suspense>
    </>
  );
};

export default ConsultationPage;
