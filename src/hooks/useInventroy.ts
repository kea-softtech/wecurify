"use client";

import { useEffect, useState } from "react";
import {
  getCategories,
  getInventoryItems,
  getManufacturers,
  getSubCategories,
} from "../app/api/inventoryapi";
import type {
  Category,
  InventoryItem,
  Manufacturer,
  SubCategory,
} from "../component/interfaces/inventory";

export const useInventory = () => {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);

  const [loading, setLoading] = useState(false);

  const fetchInventoryData = async () => {
    try {
      setLoading(true);

      const [items, manufacturerList, categoryList, subCategoryList] =
        await Promise.all([
          getInventoryItems(),
          getManufacturers(),
          getCategories(),
          getSubCategories(),
        ]);

      setInventoryItems(items.data);
      setManufacturers(manufacturerList.data);
      setCategories(categoryList.data);
      setSubCategories(subCategoryList.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventoryData();
  }, []);

  return {
    loading,
    inventoryItems,
    manufacturers,
    categories,
    subCategories,
    refreshInventory: fetchInventoryData,
  };
};
