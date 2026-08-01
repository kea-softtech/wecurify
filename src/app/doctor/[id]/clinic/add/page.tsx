"use client";
import { fetchAllServices } from "@/src/app/api/servicesapi";
import ClinicForm from "@/src/component/forms/clinicform";
import { Box } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
type Service = {
  id: string;
  name: string;
};
const AddClinicPage = () => {
  const [services, setServices] = useState<Service[]>([]);
  const params = useParams();
  const docId = params.id as string;

  useEffect(() => {
    getAllservices();
  }, []);
  const getAllservices = async () => {
    try {
      const res = await fetchAllServices();
      setServices(res?.data ?? []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* <ClinicForm services={services} doctorId={docId} /> */}
      <ClinicForm services={services} doctorId={docId} />
    </>
  );
};

export default AddClinicPage;
