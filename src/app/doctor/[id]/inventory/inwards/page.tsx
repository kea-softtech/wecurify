"use client";
import { getDocorClinics } from "@/src/app/api/clinicapi";
import {
  deleteInventory,
  getInventoryByDoctor,
} from "@/src/app/api/inventoryapi";
import DeleteConfirmationModal from "@/src/component/common/deleteConfirmationModal";
import type { Inventory } from "@/src/component/interfaces/inventory";
import type { ClinicPayload } from "@/src/component/interfaces/wecurify";
import AddInventoryModal from "@/src/component/inventory/AddInventoryModal";
import ExtractStockModal from "@/src/component/inventory/ExtractStockModal";
import ViewInventoryModal from "@/src/component/inventory/ViewInventoryModal";
import { useHeader } from "@/src/component/ui/headercontext";
import DataTable from "@/src/component/ui/table";
import { MinusIcon } from "@chakra-ui/icons";
import {
  Box,
  Heading,
  IconButton,
  Text,
  Tooltip,
  useDisclosure,
} from "@chakra-ui/react";
import { Select } from "chakra-react-select";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Inventory() {
  const params = useParams();
  const doctorId = params.id as string;
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isViewOpen,
    onOpen: onViewOpen,
    onClose: onViewClose,
  } = useDisclosure();
  const {
    isOpen: isExtractOpen,
    onOpen: onExtractOpen,
    onClose: onExtractClose,
  } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const { setHeader } = useHeader();
  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [selectedClinicId, setSelectedClinicId] = useState("");
  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [selectedInventory, setSelectedInventory] = useState<Inventory | null>(
    null,
  );
  const getInward = async () => {
    const data = await getInventoryByDoctor(doctorId);
    setInventory(data.data || []);
  };
  const filteredInventory = selectedClinicId
    ? inventory.filter((item) => item.clinicId === selectedClinicId)
    : inventory;

  const handleExtract = (item: Inventory) => {
    setSelectedInventory(item);
    onExtractOpen();
  };

  useEffect(() => {
    setHeader({
      title: "Inward Report",
      actions: [
        {
          label: "Add Inwards",
          onClick: () => {
            setSelectedInventory(null);
            onOpen();
          },
        },
      ],
    });
    getInward();
  }, []);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const response = await getDocorClinics(doctorId);
        setClinics(response.data);
      } catch (error) {
        console.error("Failed to fetch clinics:", error);
      }
    };

    if (doctorId) {
      fetchClinics();
    }
  }, [doctorId]);

  const handleView = (item: Inventory) => {
    setSelectedInventory(item);
    onViewOpen();
  };

  const handleEdit = (item: Inventory) => {
    setSelectedInventory(item);
    onOpen();
    getInward();
  };
  const handleDelete = (item: Inventory) => {
    setSelectedInventory(item);
    onDeleteOpen();
  };
  const confirmDelete = async () => {
    if (!selectedInventory) return;

    try {
      await deleteInventory(selectedInventory.id);
      await getInward();

      onDeleteClose();
      setSelectedInventory(null);
    } catch (error) {
      console.error(error);
    }
  };
  const columns = [
    {
      key: "itemName",
      header: "Item Name",
    },
    {
      key: "manufacturerId",
      header: "Manufacturer",
    },
    {
      key: "quantity",
      header: "Stock",
      render: (value: number) => <Text>{value}</Text>,
    },
    {
      key: "remainingStock",
      header: "Remaining Stock",
      render: (value: number) => `${value}`,
    },

    {
      key: "cost",
      header: "Cost",
      render: (value: number) => `₹ ${value}`,
    },
    {
      key: "expiryDate",
      header: "Expiry Date",
      render: (value: string) => new Date(value).toLocaleDateString(),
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
        data={filteredInventory}
        // loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        extraActions={(row: Inventory) => (
          <Tooltip
            color="app.primary"
            bg="app.hoverColor"
            label="Extract Stock"
          >
            <IconButton
              aria-label="Extract Stock"
              icon={<MinusIcon />}
              size="sm"
              variant="ghost"
              color="app.primary"
              _hover={{
                bg: "app.hoverColor",
              }}
              onClick={() => handleExtract(row)}
            />
          </Tooltip>
        )}
      />

      <AddInventoryModal
        isOpen={isOpen}
        onClose={onClose}
        doctorId={doctorId}
        inventory={selectedInventory}
      />
      <ViewInventoryModal
        isOpen={isViewOpen}
        onClose={onViewClose}
        inventory={selectedInventory}
      />
      <ExtractStockModal
        isOpen={isExtractOpen}
        onClose={onExtractClose}
        inventory={selectedInventory}
        onSuccess={getInward}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
        onConfirm={confirmDelete}
        itemName={selectedInventory?.itemName}
      />
    </>
  );
}
