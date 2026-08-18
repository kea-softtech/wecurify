"use client";

import {useState } from "react";
import { getDoctor } from "../app/api/doctorapi";
import type { ClinicPayload } from "../component/interfaces/wecurify";

export const useDoctor = () => {
  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDoctor = async (doctorId:string) => {
    try {
      setLoading(true);
      const response = await getDoctor(doctorId);
      setClinics(response.result?.[0]?.clinicList || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    clinics,
    loading,
    refreshDoctor: fetchDoctor,
  };
};
