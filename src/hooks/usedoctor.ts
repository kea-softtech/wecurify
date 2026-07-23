"use client";

import { useEffect, useState } from "react";
import { getDoctor } from "../app/api/doctorapi";
import type { ClinicPayload } from "../component/interfaces/wecurify";

export const useDoctor = (doctorId: string) => {
  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDoctor = async () => {
    try {
      setLoading(true);

      const response = await getDoctor(doctorId);
      console.log("response===========", response);
      setClinics(response.result?.[0]?.clinicList || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (doctorId) {
      fetchDoctor();
    }
  }, [doctorId]);

  return {
    clinics,
    loading,
    refreshDoctor: fetchDoctor,
  };
};
