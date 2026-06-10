"use client";
import { fetchAllServices } from "@/src/app/api/servicesapi";
import ClinicForm from "@/src/component/forms/addClinicform";
import { Box } from "@chakra-ui/react";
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
      setServices(res?.data ?? []);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box maxH="100vh" overflowY="auto" p={4}>
      <ClinicForm services={services} />
    </Box>
  );
};

export default AddClinicPage;
