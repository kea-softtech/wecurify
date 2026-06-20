import apiRequest from "@/src/lib/apirequest";

export const getSubscriptions = async () => {
  return await apiRequest("subscriptionplans", "GET");
};
