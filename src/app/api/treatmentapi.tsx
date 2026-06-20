import apiRequest from "@/src/lib/apirequest";

export const getDoctorTreatment = async (id: string) => {
  return apiRequest(`Treatment?doctorId=${id}`, "GET");
};

export const deleteTreatment = async (id: string) => {
  return apiRequest(`Treatment`, "DELETE", {
    where: { id: id },
  });
};
