"use client";
import { Stack } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import ClinicCard from "../ui/cliniccard";
import { useRouter } from "next/navigation";
import { Clinic } from "../constants/wecurify";
import { getAllClinics } from "@/src/app/api/clinicapi";

const DoctorClinicList = () => {
  const router = useRouter();
  const [clinics, setClinics] = useState<Clinic[]>([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getAllClinics();
        setClinics(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetch();
  }, []);
  return (
    <>
      <Stack spacing={4}>
        {clinics.map((clinic) => (
          <ClinicCard
            key={clinic.id}
            clinic={clinic}
            onBook={(id) => {
              router.push(`/patient/appointments/book/${id}`);
            }}
          />
        ))}
      </Stack>
    </>
  );
};

export default DoctorClinicList;
