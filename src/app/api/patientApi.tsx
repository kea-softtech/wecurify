import { PatientPayload } from "@/src/component/constants/wecurify";
import apiRequest from "@/src/lib/apirequest";

export const createPatientMpin = async (data: {
  mobile: string;
  mpin: string;
}) => {
  return apiRequest("Patient", "POST", data);
};

export const getPatientdetails = async (pid: string) => {
  return apiRequest(`Patient?id=${pid}`, "GET");
};

export const updatePatient = async (pid: string, data: PatientPayload) => {
  return apiRequest(`Patient`, "PUT", {
    where: { id: pid },
    data: data,
  });
};

export const getAllPatients = async () => {
  return apiRequest("Patient", "GET");
};
