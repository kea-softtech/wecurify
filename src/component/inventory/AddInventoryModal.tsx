"use client";

import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
} from "@chakra-ui/react";
import type { Inventory } from "../interfaces/inventory";
import AddInventoryForm from "./AddinventoryForm";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
  inventory?: Inventory | null;
  isViewMode?: boolean;
}

export default function AddInventoryModal({
  isOpen,
  onClose,
  doctorId,
  inventory,
  isViewMode
}: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl" scrollBehavior="inside">
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>Add Inventory</ModalHeader>

        <ModalCloseButton />

        <ModalBody pb={6}>
          <AddInventoryForm
          isViewMode={isViewMode}
            inventory={inventory}
            doctorId={doctorId}
            onSuccess={onClose}
          />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
