"use client";

import { AddIcon } from "@chakra-ui/icons";
import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  HStack,
  IconButton,
  useDisclosure,
} from "@chakra-ui/react";
import { Select } from "chakra-react-select";
import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
  UseFormSetValue,
} from "react-hook-form";

import type { SelectOption } from "../interfaces/inventory";
import AddOptionModal from "./AddOptionModal";

interface SearchableSelectFieldProps<T extends FieldValues> {
  control: Control<T>;
  setValue: UseFormSetValue<T>;
  name: FieldPath<T>;

  label: string;
  placeholder: string;
  options: SelectOption[];
  error?: string;

  createFunction?: (value: string) => Promise<unknown>;
  refresh?: () => Promise<void> | void;
}

export default function SearchableSelectField<T extends FieldValues>({
  control,
  setValue,
  name,
  label,
  placeholder,
  options,
  error,
  createFunction,
  refresh,
}: SearchableSelectFieldProps<T>) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <FormControl isInvalid={!!error}>
        <HStack justify="space-between" mb={2}>
          <FormLabel mb={0}>{label}</FormLabel>

          <IconButton
            aria-label={`Add ${label}`}
            icon={<AddIcon />}
            size="xs"
            onClick={onOpen}
            isDisabled={!createFunction}
          />
        </HStack>

        <Controller
          control={control}
          name={name}
          render={({ field }) => (
            <Select
              placeholder={placeholder}
              options={options}
              value={
                options.find((option) => option.value === field.value) ?? null
              }
              onChange={(option) => field.onChange(option?.value ?? "")}
            />
          )}
        />

        <FormErrorMessage>{error}</FormErrorMessage>
      </FormControl>

      {createFunction && (
        <AddOptionModal
          isOpen={isOpen}
          onClose={onClose}
          title={`Add ${label}`}
          label={label}
          placeholder={`Enter ${label}`}
          createFunction={createFunction}
          onSuccess={refresh}
          onCreated={(value) => {
            setValue(name, value as T[typeof name]);
          }}
        />
      )}
    </>
  );
}
