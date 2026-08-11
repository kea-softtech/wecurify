import {
  Laboratory,
  LaboratoryWork,
  Work,
} from "@/src/component/interfaces/wecurify";
import apiRequest from "@/src/lib/apirequest";

export const insertWork = async (data: Work) => {
  return apiRequest("Work", "POST", data);
};
export const getAllWork = async () => {
  return apiRequest("Work", "GET");
};
export const getDoctorWork = async (did: string) => {
  return apiRequest(`Work?doctorId=${did}`, "GET");
};
export const getLaboratoryWork = async (labworkId: string) => {
  return apiRequest(`LaboratoryWork?id=${labworkId}`, "GET");
};
export const insertLaboratory = async (data: Laboratory) => {
  return apiRequest("Laboratory", "POST", data);
};

export const getAllLabs = async () => {
  return apiRequest("Laboratory", "GET");
};

export const getDoctorLabs = async (did: string) => {
  return apiRequest(`Laboratory?doctorId=${did}`, "GET");
};
export const insertLaboratoryWork = async (data: LaboratoryWork) => {
  return apiRequest("LaboratoryWork", "POST", data);
};

export const updateLaboratoryWork = async (
  id: string,
  data: LaboratoryWork,
) => {
  return apiRequest("LaboratoryWork", "PUT", {
    where: {
      id,
    },
    data,
    many: false,
  });
};
export const getDoctorLaboratoryWork = async (id: string) => {
  return apiRequest(`LaboratoryWork?doctorId=${id}`, "GET");
};

export const getDocLabWorkWithFilters = (
  doctorId: string,
  filters: {
    labId?: string;
    startDate?: string;
    endDate?: string;
  },
) => {
  return apiRequest("LaboratoryWork", "GET", {
    doctorId,
    ...filters,
  });
};

// export const getLabWorkByDoctorId = async (doctorId: string) => {
//   return apiRequest(`LaboratoryWork`, "GET", {
//     where: {
//       doctorId: doctorId,
//     },
//   });
// };

//  <FormControl>
//               <FormLabel fontSize="13px" fontWeight="600">
//                 Upload Your Documents
//               </FormLabel>

//               <Input
//                 type="file"
//                 p={1}
//                 multiple
//                 border="1px solid"
//                 borderColor="gray.300"
//               />

//               <Text fontSize="12px" mt={2} color="gray.500">
//                 You can only upload a maximum of 2 files.
//               </Text>
//             </FormControl>

export const deleteLaboratoryWork = async (id: string) => {
  return apiRequest(`LaboratoryWork`, "DELETE", {
    where: { id: id },
  });
};
