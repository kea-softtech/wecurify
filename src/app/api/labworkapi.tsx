import {
  Laboratory,
  LaboratoryWork,
  Work,
} from "@/src/component/constants/wecurify";
import apiRequest from "@/src/lib/apirequest";

export const insertWork = async (data: Work) => {
  return apiRequest("Work", "POST", data);
};
export const getAllWork = async () => {
  return apiRequest("Work", "GET");
};
export const insertLaboratory = async (data: Laboratory) => {
  return apiRequest("Laboratory", "POST", data);
};

export const getAllLabs = async () => {
  return apiRequest("Laboratory", "GET");
};
export const insertLaboratoryWork = async (data: LaboratoryWork) => {
  return apiRequest("LaboratoryWork", "POST", data);
};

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
