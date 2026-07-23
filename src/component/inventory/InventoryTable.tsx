"use client";

import { Td, Text, Tr } from "@chakra-ui/react";

import ActionButtons from "../common/ActionButtons";
import AppTable from "../common/AppTable";
import type { Inventory } from "../interfaces/inventory";

interface InventoryTableProps {
  inventory: Inventory[];

  loading?: boolean;

  onView: (item: Inventory) => void;

  onEdit: (item: Inventory) => void;

  onDelete: (item: Inventory) => void;
  doctorId: string;
}

const headers = [
  "Sr No",
  "Item Name",
  "Manufacturer",
  "Stock",
  "Remaining Stock",
  "Expiry Date",
  "Actions",
];

export default function InventoryTable({
  inventory,
  loading = false,
  onView,
  onEdit,
  onDelete,
  doctorId,
}: InventoryTableProps) {
  if (loading) {
    return <Text>Loading...</Text>;
  }

  return (
    <AppTable headers={headers}>
      {inventory.map((item, index) => (
        <Tr key={item.id}>
          <Td>{index + 1}</Td>

          <Td>{item.itemName}</Td>

          <Td>{item.manufacturerId}</Td>

          <Td>
            {item.quantity} {item.selectedQuantity}
          </Td>

          <Td>₹ {item.cost}</Td>

          <Td>{new Date(item.expiryDate).toLocaleDateString()}</Td>

          <Td>
            <ActionButtons
              onView={() => onView(item)}
              onEdit={() => onEdit(item)}
              onDelete={() => onDelete(item)}
            />
          </Td>
        </Tr>
      ))}
    </AppTable>
  );
}
