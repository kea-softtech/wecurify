"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  itemName?: string;
  loading?: boolean;
}

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  loading = false,
}: DeleteConfirmationModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Confirm Delete</ModalHeader>

        <ModalCloseButton />

        <ModalBody>
          <Text>
            Are you sure you want to delete{" "}
            <strong>{itemName || "this item"}</strong>?
          </Text>

          <Text mt={2} fontSize="sm" color="gray.500">
            This action cannot be undone.
          </Text>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button variant="outline" onClick={onClose} isDisabled={loading}>
            Cancel
          </Button>

          <Button
            bgColor="app.primary"
            color="app.color"
            onClick={onConfirm}
            isLoading={loading}
          >
            Delete
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
