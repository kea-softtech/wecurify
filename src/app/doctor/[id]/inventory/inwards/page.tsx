"use client";
import {
  deleteInventory,
  getInventoryByDoctor,
} from "@/src/app/api/inventoryapi";
import DeleteConfirmationModal from "@/src/component/common/deleteConfirmationModal";
import type { Inventory } from "@/src/component/interfaces/inventory";
import AddInventoryModal from "@/src/component/inventory/AddInventoryModal";
import ExtractStockModal from "@/src/component/inventory/ExtractStockModal";
import ViewInventoryModal from "@/src/component/inventory/ViewInventoryModal";
import { useHeader } from "@/src/component/ui/headercontext";
import DataTable from "@/src/component/ui/table";
import { MinusIcon } from "@chakra-ui/icons";
import { IconButton, Text, Tooltip, useDisclosure } from "@chakra-ui/react";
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
  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [selectedInventory, setSelectedInventory] = useState<Inventory | null>(
    null,
  );
  const getInward = async () => {
    const data = await getInventoryByDoctor(doctorId);
    setInventory(data.data || []);
  };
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
      <DataTable
        title=""
        columns={columns}
        data={inventory}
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
