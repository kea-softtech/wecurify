import apiRequest from "@/src/lib/apirequest";

export interface CreateAssistant {
  id?: string;
  doctorId: string;
  username: string;
  password: string;
  email: string;
  mobile: string;
  moduleIds: string[];
}

export const createAssistant = async (data: CreateAssistant) => {
  return await apiRequest("Assistant", "POST", data);
};
// export const updateAssistant = async (id: string, data: CreateAssistant) => {
//   return apiRequest(`Assistant/${id}`, "PUT", data);
// };
export const updateAssistant = async (id: string, data: CreateAssistant) => {
  return apiRequest("Assistant", "PUT", {
    where: {
      id,
    },
    data,
  });
};
export const deleteAssistant = async (id: string) => {
  return apiRequest("Assistant", "DELETE", {
    where: {
      id,
    },
  });
};
export const getAssistantById = async (id: string) => {
  return apiRequest(`Assistant?id=${id}`, "GET");
};
export const getAssistantsByDoctorId = async (doctorId: string) => {
  return await apiRequest(`Assistant?doctorId=${doctorId}`, "GET");
};
export const getAccessModule = async () => {
  return await apiRequest("AccessModule", "GET");
};
