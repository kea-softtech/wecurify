"use client";
import {
  deleteInventory,
  getInventoryByDoctor,
} from "@/src/app/api/inventoryapi";
import type { Inventory } from "@/src/component/interfaces/inventory";
import AddInventoryModal from "@/src/component/inventory/AddInventoryModal";
import InventoryTable from "@/src/component/inventory/InventoryTable";
import ViewInventoryModal from "@/src/component/inventory/ViewInventoryModal";
import { useHeader } from "@/src/component/ui/headercontext";
import { useDisclosure } from "@chakra-ui/react";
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
  const { setHeader } = useHeader();
  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [selectedInventory, setSelectedInventory] = useState<Inventory | null>(
    null,
  );
  const getInward = async () => {
    const data = await getInventoryByDoctor(doctorId);
    setInventory(data.data || []);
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
  const handleDelete = async (item: Inventory) => {
    const confirmDelete = window.confirm(`Delete ${item.itemName}?`);

    if (!confirmDelete) return;

    try {
      await deleteInventory(item.id);
      await getInward();
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <InventoryTable
        doctorId={doctorId}
        inventory={inventory}
        // loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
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
    </>
  );
}
function getInward() {
  throw new Error("Function not implemented.");
}
