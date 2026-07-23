"use client";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Grid,
  GridItem,
  Text,
  Divider,
} from "@chakra-ui/react";
import type { Inventory } from "../interfaces/inventory";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  inventory: Inventory | null;
}

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <>
    <GridItem>
      <Text fontWeight="bold">{label}</Text>
    </GridItem>

    <GridItem>
      <Text>{value || "-"}</Text>
    </GridItem>
  </>
);

export default function ViewInventoryModal({
  isOpen,
  onClose,
  inventory,
}: Props) {
  if (!inventory) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>Inward Details</ModalHeader>

        <ModalCloseButton />
        <Divider />
        <ModalBody pb={6}>
          <Grid templateColumns="170px 1fr" rowGap={4}>
            <Row label="Item Name" value={inventory.itemName} />

            <Row label="Manufacturer" value={inventory.manufacturerId} />

            <Row label="Category" value={inventory.categoryId} />

            <Row label="Sub Category" value={inventory.subCategoryId} />

            <Row
              label="Quantity"
              value={`${inventory.quantity} ${inventory.selectedQuantity}`}
            />

            <Row label="SPOC" value={inventory.spoc} />

            <Row label="Clinic" value={inventory.clinicId} />

            <Row
              label="Inward Date"
              value={new Date(inventory.inwardDate).toLocaleDateString()}
            />

            <Row
              label="Expiry Date"
              value={new Date(inventory.expiryDate).toLocaleDateString()}
            />

            <Row label="Price" value={`₹ ${inventory.cost}`} />
          </Grid>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
