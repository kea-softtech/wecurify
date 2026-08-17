"use client";

import { extractInventoryStock } from "@/src/app/api/inventoryapi";
import type { Inventory } from "@/src/component/interfaces/inventory";
import {
  Button,
  Divider,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

interface ExtractStockModalProps {
  isOpen: boolean;
  onClose: () => void;
  inventory: Inventory | null;
  onSuccess: () => void;
}

export default function ExtractStockModal({
  isOpen,
  onClose,
  inventory,
  onSuccess,
}: ExtractStockModalProps) {
  const [extractQuantity, setExtractQuantity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setExtractQuantity("");
      setError("");
    }
  }, [isOpen]);

  const handleExtract = async () => {
    if (!inventory) return;

    const quantity = Number(extractQuantity);

    if (!extractQuantity || quantity <= 0) {
      setError("Please enter a valid quantity.");
      return;
    }

    if (quantity > inventory.remainingStock) {
      setError(`Only ${inventory.remainingStock} stock is available.`);
      return;
    }

    try {
      setLoading(true);
      setError("");

      await extractInventoryStock(inventory.id, quantity);

      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      setError("Failed to update stock.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>Enter Quantity</ModalHeader>
        <ModalCloseButton />
        <Divider />

        <ModalBody>
          <Text mb={4}>
            <strong>Item Name :</strong> {inventory?.itemName}
          </Text>

          <Text mb={4}>
            <strong>Remaining Stock :</strong> {inventory?.remainingStock ?? 0}
          </Text>

          <FormControl>
            <FormLabel>Extract Quantity</FormLabel>

            <Input
              type="number"
              min={1}
              max={inventory?.remainingStock ?? 0}
              value={extractQuantity}
              onChange={(e) => {
                setExtractQuantity(e.target.value);
                setError("");
              }}
              placeholder="Enter quantity"
            />
          </FormControl>

          {error && (
            <Text color="red.500" fontSize="sm" mt={2}>
              {error}
            </Text>
          )}
        </ModalBody>

        <ModalFooter>
          <Button
            bgColor="app.primary"
            color="app.color"
            onClick={handleExtract}
            isLoading={loading}
          >
            Update Stock
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
