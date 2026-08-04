"use client";

import { getDocorClinics } from "@/src/app/api/clinicapi";
import {
  createCategory,
  createInventory,
  createInventoryItem,
  createManufacturer,
  createSubCategory,
  updateInventory,
} from "@/src/app/api/inventoryapi";
import { useInventory } from "@/src/hooks/useInventroy";
import {
  inventorySchema,
  type InventoryFormValues,
} from "@/src/lib/utils/inventorySchema";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  SimpleGrid,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import SearchableSelectField from "../common/SearchableSelectField";
import type { Inventory } from "../interfaces/inventory";
import type { ClinicPayload } from "../interfaces/wecurify";
import DateFields from "./DateFields";
import QuantityField from "./QuantityField";

interface Props {
  doctorId: string;
  onSuccess?: () => void;
  inventory?: Inventory | null;
  isViewMode?: boolean;
}

export default function AddInventoryForm({
  doctorId,
  onSuccess,
  inventory,
  isViewMode,
}: Props) {
  console.log("doctorId----------", doctorId);
  const toast = useToast();

  const [loading, setLoading] = useState(false);
  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const {
    inventoryItems,
    manufacturers,
    categories,
    subCategories,
    refreshInventory,
  } = useInventory();

  const {
    control,
    handleSubmit,
    register,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inventorySchema),
    defaultValues: {
      itemName: "",
      manufacturerId: "",
      categoryId: "",
      subCategoryId: "",
      quantity: 0,
      quantityUnit: "",
      cost: 0,
      spoc: "",
      clinicId: "",
      inwardDate: undefined,
      expiryDate: undefined,
    },
  });
  useEffect(() => {
    if (inventory) {
      reset({
        itemName: inventory.itemName,
        manufacturerId: inventory.manufacturerId,
        categoryId: inventory.categoryId,
        subCategoryId: inventory.subCategoryId,
        clinicId: inventory.clinicId,
        quantity: inventory.quantity,
        quantityUnit: inventory.selectedQuantity,
        cost: inventory.cost,
        spoc: inventory.spoc,
        inwardDate: new Date(inventory.inwardDate),
        expiryDate: new Date(inventory.expiryDate),
      });
    }
  }, [inventory, reset]);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const response = await getDocorClinics(doctorId);
        console.log("Clinics fetched successfully:", response.data);
        setClinics(response.data || []);
      } catch (error) {
        console.error(error);
      }
    };
    if (doctorId) {
      fetchClinics();
    }
  }, [doctorId]);

  const onSubmit = async (data: InventoryFormValues) => {
    try {
      setLoading(true);

      const payload = {
        doctorId,
        clinicId: data.clinicId,

        itemName: data.itemName,
        manufacturerId: data.manufacturerId,
        categoryId: data.categoryId,
        subCategoryId: data.subCategoryId,

        quantity: data.quantity,
        selectedQuantity: data.quantityUnit,

        cost: data.cost,
        spoc: data.spoc,

        inwardDate: data.inwardDate,
        expiryDate: data.expiryDate,
      };

      if (inventory?.id) {
        await updateInventory(inventory.id, payload);
      } else {
        await createInventory(payload);
      }

      refreshInventory();

      toast({
        title: "Inventory Added Successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onSuccess?.();
    } catch (error) {
      toast({
        title: "Failed to add inventory",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box bg="white" p={6} rounded="lg" shadow="md">
      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={6}>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
            <SearchableSelectField
              control={control}
              setValue={setValue}
              name="itemName"
              label="Item Name"
              placeholder="Select Item"
              options={inventoryItems.map((item) => ({
                label: item.itemName,
                value: item.itemName,
              }))}
              error={errors.itemName?.message}
              createFunction={createInventoryItem}
              refresh={refreshInventory}
            />
            <FormControl isInvalid={!!errors.cost}>
              <FormLabel>Cost</FormLabel>
              <Input
                type="number"
                placeholder="Cost"
                {...register("cost", { valueAsNumber: true })}
              />
              <FormErrorMessage>{errors.cost?.message}</FormErrorMessage>
            </FormControl>

            <SearchableSelectField
              control={control}
              setValue={setValue}
              name="manufacturerId"
              label="Manufacturer"
              placeholder="Select Manufacturer"
              options={manufacturers.map((item) => ({
                label: item.manufacturerName,
                value: item.manufacturerName,
              }))}
              error={errors.manufacturerId?.message}
              createFunction={createManufacturer}
              refresh={refreshInventory}
            />
            <SearchableSelectField
              control={control}
              setValue={setValue}
              name="categoryId"
              label="Category"
              placeholder="Select Category"
              options={categories.map((item) => ({
                label: item.category,
                value: item.category,
              }))}
              error={errors.categoryId?.message}
              createFunction={createCategory}
              refresh={refreshInventory}
            />
            <SearchableSelectField
              control={control}
              setValue={setValue}
              name="subCategoryId"
              label="Sub Category"
              placeholder="Select Sub Category"
              options={subCategories.map((item) => ({
                label: item.subCategory,
                value: item.subCategory,
              }))}
              error={errors.subCategoryId?.message}
              createFunction={createSubCategory}
              refresh={refreshInventory}
            />
            <FormControl isInvalid={!!errors.spoc}>
              <FormLabel>SPOC</FormLabel>
              <Input placeholder="SPOC" {...register("spoc")} />
              <FormErrorMessage>{errors.spoc?.message}</FormErrorMessage>
            </FormControl>
            <SearchableSelectField
              control={control}
              setValue={setValue}
              name="clinicId"
              label="Clinic"
              placeholder="Select Clinic"
              options={clinics.map((clinic) => ({
                label: clinic.clinicName,
                value: clinic.id || "",
              }))}
              error={errors.clinicId?.message}
            />
            <QuantityField control={control} errors={errors} />

            <DateFields control={control} errors={errors} />
          </SimpleGrid>

          {!isViewMode && (
            <Button
              type="submit"
              colorScheme="blue"
              isLoading={loading}
              loadingText="Saving..."
              width="220px"
            >
              {inventory ? "Update Inventory" : "Save Inventory"}
            </Button>
          )}
        </VStack>
      </form>
    </Box>
  );
}
