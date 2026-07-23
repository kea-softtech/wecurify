import { PatientPayload } from "@/src/component/interfaces/wecurify";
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

export const creatPatient = async (data: PatientPayload) => {
  return apiRequest(`Patient`, "POST", data);
};

export const getAllPatients = async () => {
  return apiRequest("Patient", "GET");
};

export const loginPatient = async (data: {
  mobile: string;
  mpin: string;
  role: string;
}) => {
  const res = await fetch("/api/auth/signin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  console.log("LOGIN RESPONSE =====>", result);

  if (!res.ok) {
    throw new Error(result.error || "Login failed");
  }

  return result;
};

export const searchPatients = async (search: string) => {
  return apiRequest(`Patient?search=${encodeURIComponent(search)}`, "GET");
};
