import apiRequest from "@/src/lib/apirequest";

export const getDocotorMedicine = async (id: string) => {
  return apiRequest(`DoctorMedicine?doctorId=${id}`, "GET");
};

export const deleteMedicine = async (id: string) => {
  return apiRequest(`DoctorMedicine`, "DELETE", {
    where: { id: id },
  });
};
