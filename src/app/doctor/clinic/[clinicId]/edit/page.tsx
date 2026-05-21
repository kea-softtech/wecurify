"use client";

import ClinicForm from "@/src/component/forms/addClinicform";
import { DayOfWeek, getClinicById } from "@/src/app/api/clinicapi";
import { Spinner, Center } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { fetchAllServices } from "@/src/app/api/servicesapi";
type ClinicData = {
  id: string;
  clinicName: string;
  address?: string;
  clinicNumber?: string;
  accountNumber?: string;
  IFSCcode?: string;

  services: string[];

  schedules: {
    dayOfWeek: DayOfWeek;

    shifts: {
      shiftName: string;
      startTime: string;
      endTime: string;
      slotDuration: number;
    }[];
  }[];
};
const EditClinicPage = () => {
  const params = useParams();

  const clinicId = params.clinicId as string;

  const [clinic, setClinic] = useState<ClinicData | null>(null);

  const [services, setServices] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [data, servicesData] = await Promise.all([
          getClinicById(clinicId),
          fetchAllServices(),
        ]);

        console.log("--------", data);
        setClinic({
          ...data.data,

          services: data.data.services.map((item: any) => item.serviceId),
        });

        setServices(servicesData?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (clinicId) {
      loadData();
    }
  }, [clinicId]);

  if (loading) {
    return (
      <Center h="400px">
        <Spinner size="lg" />
      </Center>
    );
  }

  if (!clinic) {
    return <div>Clinic not found</div>;
  }

  return <ClinicForm services={services} initialData={clinic} mode="edit" />;
};

export default EditClinicPage;
