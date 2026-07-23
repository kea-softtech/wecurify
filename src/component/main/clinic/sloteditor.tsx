"use client";

import {
  Button,
  Grid,
  GridItem,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

import {
  deleteSlot,
  getSlotByShiftId,
  updateSlot,
} from "@/src/app/api/clinicapi";

import { ClinicSlot } from "../../interfaces/wecurify";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  shiftId: string;
  onSuccess: () => Promise<void>;
}

export default function SlotEditorModal({
  isOpen,
  onClose,
  shiftId,
  onSuccess,
}: Props) {
  const [slots, setSlots] = useState<ClinicSlot[]>([]);

  const [selectedSlot, setSelectedSlot] = useState<ClinicSlot | null>(null);

  const [startTime, setStartTime] = useState("");

  const [endTime, setEndTime] = useState("");

  const fetchSlots = async () => {
    if (!shiftId) return;

    try {
      const res = await getSlotByShiftId(shiftId);

      setSlots(res.data);
      console.log("--------------56", res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isOpen && shiftId) {
      fetchSlots();
    }
  }, [isOpen, shiftId]);

  const handleSelectSlot = (slot: ClinicSlot) => {
    setSelectedSlot(slot);

    setStartTime(new Date(slot.startTime).toTimeString().slice(0, 5));

    setEndTime(new Date(slot.endTime).toTimeString().slice(0, 5));
  };

  const handleUpdate = async () => {
    if (!selectedSlot) return;

    try {
      const startDate = new Date(selectedSlot.startTime);
      const endDate = new Date(selectedSlot.endTime);

      const [startHour, startMinute] = startTime.split(":").map(Number);
      const [endHour, endMinute] = endTime.split(":").map(Number);

      startDate.setHours(startHour, startMinute, 0, 0);
      endDate.setHours(endHour, endMinute, 0, 0);

      await updateSlot(selectedSlot.id, {
        startTime: startDate.toISOString(),
        endTime: endDate.toISOString(),
      });

      await fetchSlots();
      await onSuccess();

      setSelectedSlot(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    if (!selectedSlot) return;

    try {
      await deleteSlot(selectedSlot.id);

      await fetchSlots();
      await onSuccess();

      setSelectedSlot(null);
    } catch (error) {
      console.error(error);
    }
  };

  console.log(slots.map((s) => s.id));

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>Edit Slots</ModalHeader>

        <ModalBody>
          <VStack spacing={5}>
            <Grid templateColumns="repeat(4,1fr)" gap={3} w="100%">
              {slots.map((slot) => (
                <GridItem key={slot.id}>
                  <Button
                    w="100%"
                    variant={selectedSlot?.id === slot.id ? "solid" : "outline"}
                    colorScheme={selectedSlot?.id === slot.id ? "blue" : "gray"}
                    onClick={() => handleSelectSlot(slot)}
                  >
                    {new Date(slot.startTime).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Button>
                </GridItem>
              ))}
            </Grid>

            {selectedSlot && (
              <>
                <HStack w="100%">
                  <VStack flex={1}>
                    <Text>Start Time</Text>

                    <Input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                    />
                  </VStack>

                  <VStack flex={1}>
                    <Text>End Time</Text>

                    <Input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                    />
                  </VStack>
                </HStack>
              </>
            )}
          </VStack>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button
            colorScheme="red"
            onClick={handleDelete}
            isDisabled={!selectedSlot}
          >
            Delete
          </Button>

          <Button
            colorScheme="blue"
            onClick={handleUpdate}
            isDisabled={!selectedSlot}
          >
            Update
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
