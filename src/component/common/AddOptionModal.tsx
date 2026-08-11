"use client";

import {
  Button,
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
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";

interface AddOptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  label: string;
  placeholder: string;

  createFunction?: (value: string) => Promise<void>;
  onSuccess?: () => Promise<void> | void;
  onCreated?: (value: string) => void;
}

export default function AddOptionModal({
  isOpen,
  onClose,
  title,
  label,
  placeholder,
  createFunction,
  onSuccess,
  onCreated,
}: AddOptionModalProps) {
  const toast = useToast();

  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!value.trim()) {
      toast({
        title: `${label} is required`,
        status: "warning",
      });
      return;
    }

    try {
      setLoading(true);

      await createFunction?.(value);

      await onSuccess?.();

      onCreated?.(value);

      toast({
        title: `${label} Added Successfully`,
        status: "success",
        duration: 3000,
      });

      setValue("");
      onClose();
    } catch (error) {
      toast({
        title: "Something went wrong",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>{title}</ModalHeader>

        <ModalCloseButton />

        <ModalBody>
          <FormControl>
            <FormLabel>{label}</FormLabel>

            <Input
              placeholder={placeholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button mr={3} onClick={onClose} variant="ghost">
            Cancel
          </Button>

          <Button colorScheme="blue" onClick={handleSave} isLoading={loading}>
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
