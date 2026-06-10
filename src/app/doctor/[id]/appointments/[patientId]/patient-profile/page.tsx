"use client";
import { getPatientdetails } from "@/src/app/api/patientApi";
import { Patient } from "@/src/component/constants/wecurify";
import PatientProfile from "@/src/component/main/patient/profile";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const PatientProfilePage = () => {
  const params = useParams();
  const id = params.patientId as string;
  const docId = params.id as string;
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getPatientdetails(id);
        setPatient(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetch();
  }, [id]);
  const router = useRouter();
  const handleBooking = () => {
    router.push(`/doctor/${docId}/appointments/${id}/book-appointment`);
  };
  return (
    <>
      {patient && (
        <PatientProfile patient={patient} onBooking={handleBooking} />
      )}
    </>
  );
};

export default PatientProfilePage;
