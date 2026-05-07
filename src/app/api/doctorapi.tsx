import apiRequest from "@/src/lib/apirequest";

export const registerDoctor = async (data: {
  mobile: string;
  mpin: string;
}) => {
  console.log("Registering doctor with data:", data);
  const { mobile, mpin } = data;
  return apiRequest("doctors", "POST", { mobile, mpin });
};
