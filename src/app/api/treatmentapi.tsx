import apiRequest from "@/src/lib/apirequest";

export const getDoctorTreatment = async (id: string) => {
  return apiRequest(`Treatment?doctorId=${id}`, "GET");
};

export const deleteTreatment = async (id: string) => {
  return apiRequest(`Treatment`, "DELETE", {
    where: { id: id },
  });
};

export const getLabTest = async () => {
  return apiRequest(`LabTest?limit=1500`, "GET");
};

export const getSymptom = async () => {
  return apiRequest(`Symptom?limit=1000`, "GET");
};

export const insertSymptom = async (data: { name: string }) => {
  return apiRequest(`Symptom`, "POST", data);
};
