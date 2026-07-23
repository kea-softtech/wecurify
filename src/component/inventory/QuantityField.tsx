"use client";

import type { InventoryFormValues } from "@/src/lib/utils/inventorySchema";
import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  SimpleGrid,
} from "@chakra-ui/react";
import { Select } from "chakra-react-select";
import { Control, Controller, FieldErrors } from "react-hook-form";
import AppNumberInputField from "../common/NumberInputField";

interface Props {
  control: Control<InventoryFormValues>;
  errors: FieldErrors<InventoryFormValues>;
}

const quantityOptions = [
  { label: "Tablet", value: "Tablet" },
  { label: "Bottle", value: "Bottle" },
  { label: "Strip", value: "Strip" },
  { label: "Box", value: "Box" },
  { label: "Piece", value: "Piece" },
];

export default function QuantityField({ control, errors }: Props) {
  return (
    <SimpleGrid columns={2} spacing={4}>
      <AppNumberInputField
        control={control}
        name="quantity"
        label="Quantity"
        placeholder="Enter Quantity"
        error={errors.quantity?.message}
      />

      <FormControl isInvalid={!!errors.quantityUnit}>
        <FormLabel>Unit</FormLabel>

        <Controller
          control={control}
          name="quantityUnit"
          render={({ field }) => (
            <Select
              placeholder="Select"
              options={quantityOptions}
              value={
                quantityOptions.find(
                  (option) => option.value === field.value,
                ) || null
              }
              onChange={(option) => field.onChange(option?.value ?? "")}
            />
          )}
        />

        <FormErrorMessage>{errors.quantityUnit?.message}</FormErrorMessage>
      </FormControl>
    </SimpleGrid>
  );
}
