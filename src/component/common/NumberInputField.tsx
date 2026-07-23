"use client";

import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";

import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

interface NumberInputFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;

  label: string;
  placeholder?: string;
  error?: string;
  min?: number;
}
export default function AppNumberInputField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
    error,
  min = 0,
}: NumberInputFieldProps<T>){
  return (
    <FormControl isInvalid={!!error}>
      <FormLabel>{label}</FormLabel>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <NumberInput
            min={min}
            value={field.value ?? 0}
            onChange={(_, valueAsNumber) =>
              field.onChange(isNaN(valueAsNumber) ? 0 : valueAsNumber)
            }
          >
            <NumberInputField placeholder={placeholder} />
          </NumberInput>
        )}
      />

      <FormErrorMessage>{error}</FormErrorMessage>
    </FormControl>
  );
}
