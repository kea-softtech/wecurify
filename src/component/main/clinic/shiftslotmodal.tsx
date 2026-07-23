"use client";

import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

import {
  createSlot,
  getSlotByShiftId,
  updateSlot,
} from "@/src/app/api/clinicapi";

import { ClinicSlot } from "../../interfaces/wecurify";

interface SlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  shiftId: string;
  slot?: ClinicSlot | null;
  onSuccess: () => Promise<void>;
}

interface SlotFormData {
  startTime: string;
  endTime: string;
}

export default function SlotModal({
  isOpen,
  onClose,
  shiftId,
  slot,
  onSuccess,
}: SlotModalProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<SlotFormData>({
    startTime: "",
    endTime: "",
  });

  const toast = useToast();

  const formatForInput = (dateString: string) => {
    const date = new Date(dateString);

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  useEffect(() => {
    if (slot) {
      setFormData({
        startTime: formatForInput(slot.startTime),
        endTime: formatForInput(slot.endTime),
      });
    } else {
      setFormData({
        startTime: "",
        endTime: "",
      });
    }
  }, [slot, isOpen]);

  const handleClose = () => {
    setFormData({
      startTime: "",
      endTime: "",
    });

    onClose();
  };

  const convertTimeToISO = (time: string) => {
    const today = new Date().toISOString().split("T")[0];

    return new Date(`${today}T${time}:00`).toISOString();
  };

  const fetchSlots = async () => {
    try {
      await getSlotByShiftId(shiftId);
    } catch (error) {
      console.log(error);
    }
  };
  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        startTime: convertTimeToISO(formData.startTime),
        endTime: convertTimeToISO(formData.endTime),
      };

      if (slot?.id) {
        await updateSlot(slot.id, payload);
        toast({
          description: "Slot update successfully",
          duration: 3000,
          position: "top-right",
          isClosable: true,
          status: "success",
        });
        fetchSlots();
      } else {
        await createSlot({
          shiftId,
          ...payload,
        });
        toast({
          description: "Slot created successfully",
          duration: 3000,
          position: "top-right",
          isClosable: true,
          status: "info",
        });
        fetchSlots();
      }

      await onSuccess();

      handleClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>{slot ? "Edit Slot" : "Add Slot"}</ModalHeader>

        <ModalBody>
          <VStack spacing={4}>
            <FormControl isRequired>
              <FormLabel>Start Time</FormLabel>

              <Input
                type="time"
                value={formData.startTime}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    startTime: e.target.value,
                  }))
                }
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>End Time</FormLabel>

              <Input
                type="time"
                value={formData.endTime}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    endTime: e.target.value,
                  }))
                }
              />
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button variant="ghost" onClick={handleClose}>
            Cancel
          </Button>

          <Button
            colorScheme="blue"
            onClick={handleSubmit}
            isLoading={loading}
            isDisabled={!formData.startTime || !formData.endTime}
          >
            {slot ? "Update" : "Create"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
