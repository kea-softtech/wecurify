"use client";
import { fetchAllServices } from "@/src/app/api/servicesapi";
import ClinicForm from "@/src/component/forms/addClinicform";
import React, { useEffect, useState } from "react";
type Service = {
  id: string;
  name: string;
};
const AddClinicPage = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    getAllservices();
  }, []);
  const getAllservices = async () => {
    try {
      const res = await fetchAllServices();
      //  console.log("18--------", res);
      setServices(res?.data ?? []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <ClinicForm services={services} />
    </>
  );
};

export default AddClinicPage;
