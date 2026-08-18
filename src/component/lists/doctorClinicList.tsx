"use client";
import { getAllClinics } from "@/src/app/api/clinicapi";
import { Stack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Clinic } from "../interfaces/wecurify";
import ClinicCard from "../ui/cliniccard";
import { useHeader } from "../ui/headercontext";
interface props {
  dId?: string;
  pId?: string;
}
const DoctorClinicList = ({ dId, pId }: props) => {
  const router = useRouter();
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const { setHeader } = useHeader();
  useEffect(() => {
    setHeader({
      title: "Clinic List",
    });
  }, []);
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
