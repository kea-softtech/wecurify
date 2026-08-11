"use client";

import { getDocorClinics } from "@/src/app/api/clinicapi";
import { getInventoryByDoctor } from "@/src/app/api/inventoryapi";
import type { ClinicPayload } from "@/src/component/interfaces/wecurify";
import { useHeader } from "@/src/component/ui/headercontext";
import DataTable from "@/src/component/ui/table";
import { Box, Heading } from "@chakra-ui/react";
import { Select } from "chakra-react-select";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface OutwardStock {
  id: string;
  inventoryId: string;
  usedStock: number;
  outwardDate: string;
}

interface Inventory {
  id: string;
  itemName: string;
  manufacturerId: string;
  outwardStocks: OutwardStock[];
  clinicId: string;
}

interface OutwardRow {
  id: string;
  itemName: string;
  manufacturer: string;
  outwardDate: string;
  usedQuantity: number;
}

export default function OutwardTable() {
  const params = useParams();
  const doctorId = params.id as string;

  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(false);

  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [selectedClinicId, setSelectedClinicId] = useState("");
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "Outward Report",
    });
  }, []);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const response = await getDocorClinics(doctorId);

        setClinics(response.data || []);
      } catch (error) {
        console.error("Failed to fetch clinics:", error);
      }
    };

    if (doctorId) {
      fetchClinics();
    }
  }, [doctorId]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        setLoading(true);

        const response = await getInventoryByDoctor(doctorId);

        const inventories: Inventory[] = response.data || [];

        setInventory(inventories);
      } catch (error) {
        console.error("Failed to fetch inventory:", error);
      } finally {
        setLoading(false);
      }
    };

    if (doctorId) {
      fetchInventory();
    }
  }, [doctorId]);

  const filteredInventory = selectedClinicId
    ? inventory.filter((item) => item.clinicId === selectedClinicId)
    : inventory;

  const outwardData: OutwardRow[] = filteredInventory.flatMap((inventoryItem) =>
    inventoryItem.outwardStocks.map((outward) => ({
      id: outward.id,
      itemName: inventoryItem.itemName,
      manufacturer: inventoryItem.manufacturerId,
      outwardDate: outward.outwardDate,
      usedQuantity: outward.usedStock,
    })),
  );

  const columns = [
    {
      key: "itemName",
      header: "Item Name",
    },
    {
      key: "manufacturer",
      header: "Manufacturer Name",
    },
    {
      key: "outwardDate",
      header: "Outward Date",
      render: (value: string) => new Date(value).toLocaleDateString("en-GB"),
    },
    {
      key: "usedQuantity",
      header: "Used Quantity",
    },
  ];

  return (
    <>
      <Box mb={4} width="300px">
        <Heading size="sm" mb={2}>
          {" "}
          Search data by clinic
        </Heading>
        <Select
          placeholder="Select Clinic"
          value={
            clinics
              .map((clinic) => ({
                label: clinic.clinicName,
                value: clinic.id || "",
              }))
              .find((option) => option.value === selectedClinicId) || null
          }
          options={clinics.map((clinic) => ({
            label: clinic.clinicName,
            value: clinic.id || "",
          }))}
          onChange={(selectedOption) => {
            setSelectedClinicId(selectedOption?.value || "");
          }}
        />
      </Box>

      <DataTable
        title=""
        columns={columns}
        data={outwardData}
        loading={loading}
      />
    </>
  );
}
