"use client";
import { Stack } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import ClinicCard from "../ui/cliniccard";
import { useRouter } from "next/navigation";
import { Clinic } from "../constants/wecurify";
import { getAllClinics } from "@/src/app/api/clinicapi";
interface props {
  dId?: string;
  pId?: string;
}
const DoctorClinicList = ({ dId, pId }: props) => {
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
              router.push(
                `/doctor/${dId}/appointments/${pId}/book-appointment/${id}`,
              );
            }}
          />
        ))}
      </Stack>
    </>
  );
};

export default DoctorClinicList;
