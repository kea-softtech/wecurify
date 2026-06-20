"use client";
import { getClinicById } from "@/src/app/api/clinicapi";
import ClinicSchedule from "@/src/component/main/clinic/clinicschedule";
import { ClinicResponse } from "@/src/component/main/clinicedit";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const UpdateClinicSchedule = () => {
  const params = useParams();

  const clinicId = params.clinicId as string;
  const [clinic, setClinic] = useState<ClinicResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [data] = await Promise.all([getClinicById(clinicId)]);

        setClinic(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (clinicId) loadData();
  }, [clinicId]);
  return (
    <>
      <ClinicSchedule clinic={clinic} clinicId={clinicId} />
    </>
  );
};

export default UpdateClinicSchedule;
