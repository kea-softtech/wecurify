import apiRequest from "@/src/lib/apirequest";

export const fetchAllServices = (limit = 100, page = 1) =>
  apiRequest("Service", "GET", { limit, page });
