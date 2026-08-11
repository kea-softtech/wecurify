// import { z } from "zod";

// export const inventorySchema = z.object({
//   itemName: z.string().min(1, "Item Name is required"),

//   manufacturerName: z
//     .string()
//     .min(1, "Manufacturer is required"),

//   category: z
//     .string()
//     .min(1, "Category is required"),

//   subCategory: z
//     .string()
//     .min(1, "Sub Category is required"),

//   quantity: z.coerce
//     .number()
//     .min(1, "Quantity must be greater than 0"),

//   quantityUnit: z
//     .string()
//     .min(1, "Please select quantity unit"),

//   cost: z.coerce
//     .number()
//     .min(1, "Cost is required"),

//   spoc: z
//     .string()
//     .min(1, "SPOC is required"),

//   clinicId: z
//     .string()
//     .min(1, "Please select clinic"),

//   inwardDate: z.date({
//     required_error: "Inward Date is required",
//   }),

//   expiryDate: z.date({
//     required_error: "Expiry Date is required",
//   }),
// });

// export type InventoryFormValues = z.infer<
//   typeof inventorySchema
// >;
import { z } from "zod";

export const inventorySchema = z.object({
  itemName: z.string().trim().min(1, "Item Name is required"),

  manufacturerId: z.string().trim().min(1, "Manufacturer is required"),

  categoryId: z.string().trim().min(1, "Category is required"),

  subCategoryId: z.string().trim().min(1, "Sub Category is required"),

  quantity: z
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "Quantity is required"
          : "Quantity must be a number",
    })
    .min(1, "Quantity must be greater than 0"),

  quantityUnit: z.string().trim().min(1, "Please select quantity unit"),

  cost: z
    .number({
      error: (issue) =>
        issue.input === undefined ? "Cost is required" : "Cost must be a number",
    })
    .min(1, "Cost must be greater than 0"),

  spoc: z.string().trim().min(1, "SPOC is required"),

  clinicId: z.string().trim().min(1, "Please select clinic"),

  inwardDate: z.date({
    error: (issue) =>
      issue.input === undefined
        ? "Inward Date is required"
        : "Inward Date must be a valid date",
  }),

  expiryDate: z.date({
    error: (issue) =>
      issue.input === undefined
        ? "Expiry Date is required"
        : "Expiry Date must be a valid date",
  }),
});

export type InventoryFormValues = z.infer<typeof inventorySchema>;
