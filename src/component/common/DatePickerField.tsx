"use client";

import "react-datepicker/dist/react-datepicker.css";

import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
} from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
} from "react-hook-form";

interface DatePickerFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  error?: string;
  placeholder?: string;
  minDate?: Date;
}

export default function DatePickerField<T extends FieldValues>({
  control,
  name,
  label,
  error,
  placeholder,
  minDate,
}: DatePickerFieldProps<T>) {
  return (
    <FormControl isInvalid={!!error}>
      <FormLabel>{label}</FormLabel>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <DatePicker
            selected={field.value as Date | null}
            onChange={(date) => field.onChange(date)}
            dateFormat="dd/MM/yyyy"
            minDate={minDate}
            placeholderText={placeholder}
            customInput={
              <Input
                readOnly
                placeholder={placeholder}
              />
            }
          />
        )}
      />

      <FormErrorMessage>{error}</FormErrorMessage>
    </FormControl>
  );
}