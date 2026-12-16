import apiRequest from "@/src/lib/apirequest";

export const getFAQ = async () => {
  return apiRequest("FAQ", "GET");
};
