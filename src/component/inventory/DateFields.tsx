"use client";

import type { InventoryFormValues } from "@/src/lib/utils/inventorySchema";
import { SimpleGrid } from "@chakra-ui/react";
import { Control, FieldErrors } from "react-hook-form";
import DatePickerField from "../common/DatePickerField";

interface Props {
  control: Control<InventoryFormValues>;
  errors: FieldErrors<InventoryFormValues>;
}

export default function DateFields({ control, errors }: Props) {
  return (
    <SimpleGrid columns={2} spacing={4}>
      <DatePickerField
        control={control}
        name="inwardDate"
        label="Inward Date"
        placeholder="Select Inward Date"
        error={errors.inwardDate?.message}
      />

      <DatePickerField
        control={control}
        name="expiryDate"
        label="Expiry Date"
        placeholder="Select Expiry Date"
        error={errors.expiryDate?.message}
      />
    </SimpleGrid>
  );
}
