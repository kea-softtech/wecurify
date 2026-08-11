import type { CreateInventoryPayload } from "@/src/component/interfaces/inventory";
import apiRequest from "@/src/lib/apirequest";

// Inventory Items
export const getInventoryItems = async () => {
  return apiRequest("InventoryItem", "GET");
};

export const createInventoryItem = async (itemName: string) => {
  return apiRequest("InventoryItem", "POST", {
    itemName,
  });
};
export const updateInventory = async (
  id: string,
  data: CreateInventoryPayload,
) => {
  return apiRequest("Inventory", "PUT", {
    where: {
      id,
    },
    data,
  });
};
export const extractInventoryStock = async (
  id: string,
  extractQuantity: number,
) => {
  return apiRequest("Inventory", "PUT", {
    where: {
      id,
    },
    data: {
      extractQuantity,
    },
  });
};
// Manufacturer
export const getManufacturers = async () => {
  return apiRequest("Manufacturer", "GET");
};

export const createManufacturer = async (manufacturerName: string) => {
  return apiRequest("Manufacturer", "POST", {
    manufacturerName,
  });
};

// Category
export const getCategories = async () => {
  return apiRequest("Category", "GET");
};

export const createCategory = async (category: string) => {
  return apiRequest("Category", "POST", {
    category,
  });
};

// Sub Category
export const getSubCategories = async () => {
  return apiRequest("SubCategory", "GET");
};

export const createSubCategory = async (subCategory: string) => {
  return apiRequest("SubCategory", "POST", {
    subCategory,
  });
};

// Inventory
export const createInventory = async (data: CreateInventoryPayload) => {
  return apiRequest("Inventory", "POST", data);
};

export const getInventories = async () => {
  return apiRequest("Inventory", "GET");
};

export const getInventoryByDoctor = async (doctorId: string) => {
  return apiRequest(`Inventory?doctorId=${doctorId}`, "GET");
};

export const getInventoryByClinic = async (clinicId: string) => {
  return apiRequest("Inventory", "GET", {
    clinicId,
  });
};

export const getInventoryById = async (id: string) => {
  return apiRequest(`Inventory/${id}`, "GET");
};

export const deleteInventory = async (id: string) => {
  return apiRequest("Inventory", "DELETE", {
    where: {
      id: id,
    },
  });
};
