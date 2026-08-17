export interface InventoryItem {
  id: string;
  itemName: string;
}

export interface Manufacturer {
  id: string;
  manufacturerName: string;
}

export interface Category {
  id: string;
  category: string;
}

export interface SubCategory {
  id: string;
  subCategory: string;
}

export interface Clinic {
  id: string;
  clinicName: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface CreateInventoryPayload {
  doctorId: string;
  clinicId: string;

  itemName: string;
  manufacturerId: string;
  categoryId: string;
  subCategoryId: string;

  quantity: number;
  selectedQuantity: string;

  cost: number;
  spoc: string;

  inwardDate: Date;
  expiryDate: Date;
}

export interface OutwardStock {
  id: string;
  inventoryId: string;
  usedStock: number;
  outwardDate: string;
}

export interface Inventory extends CreateInventoryPayload {
  id: string;
  remainingStock: number;
  totalUsedStock: number;
  outwardStocks: OutwardStock[];
}
