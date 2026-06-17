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
  VStack,
  Divider,
  HStack,
  IconButton,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  createShift,
  updateShift,
  deleteShift,
  getSlotByShiftId,
} from "@/src/app/api/clinicapi";
import { ClinicShiftPayload, ClinicSlot } from "../../constants/wecurify";
import { formatTimeForInput } from "@/src/lib/helperfunction";
import SlotModal from "./shiftslotmodal";
import SlotEditorModal from "./sloteditor";

interface ShiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  scheduleId: string;
  shift?: ClinicShiftPayload | null;
  onSuccess: () => Promise<void>;
}

export default function ShiftModal({
  isOpen,
  onClose,
  scheduleId,
  shift,
  onSuccess,
}: ShiftModalProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<ClinicShiftPayload>({
    scheduleId,
    shiftName: "",
    startTime: "",
    endTime: "",
    slotDuration: 15,
  });

  const [slots, setSlots] = useState<ClinicSlot[]>([]);

  const generatedSlots = (() => {
    if (!formData.startTime || !formData.endTime || !formData.slotDuration)
      return [];

    const result = [];

    const start = new Date(`2000-01-01T${formData.startTime}:00`);

    const end = new Date(`2000-01-01T${formData.endTime}:00`);

    let current = new Date(start);

    while (current < end) {
      const slotStart = new Date(current);

      current = new Date(current.getTime() + formData.slotDuration * 60000);

      if (current > end) break;

      result.push({
        start: slotStart.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        end: current.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    }

    return result;
  })();
  useEffect(() => {
    if (shift) {
      setFormData({
        scheduleId,
        shiftName: shift.shiftName ?? "",
        startTime: shift.startTime,
        endTime: shift.endTime,
        slotDuration: shift.slotDuration,
        id: shift.id,
      });

      setSlots(shift.slots ?? []);
    } else {
      setFormData({
        scheduleId,
        shiftName: "",
        startTime: "",
        endTime: "",
        slotDuration: 15,
      });

      setSlots([]);
    }
  }, [shift, scheduleId, isOpen]);
  useEffect(() => {
    if (shift?.id) {
      fetchSlots();
    }
  }, [shift?.id]);
  const fetchSlots = async () => {
    if (!shift?.id) return;

    try {
      const res = await getSlotByShiftId(shift.id);
      setSlots(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (shift?.id) {
        await updateShift(shift.id, {
          shiftName: formData.shiftName,
          startTime: formData.startTime,
          endTime: formData.endTime,
          slotDuration: formData.slotDuration,
          scheduleId,
        });

        await fetchSlots();
      } else {
        await createShift({
          scheduleId,
          shiftName: formData.shiftName,
          startTime: formData.startTime,
          endTime: formData.endTime,
          slotDuration: formData.slotDuration,
        });
      }

      await onSuccess();

      handleClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!shift?.id) return;

    try {
      setLoading(true);

      await deleteShift(shift.id);

      await onSuccess();

      handleClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      scheduleId,
      shiftName: "",
      startTime: "",
      endTime: "",
      slotDuration: 15,
    });

    onClose();
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={handleClose} size="4xl">
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>{shift ? "Edit Shift" : "Add Shift"}</ModalHeader>

          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Shift Name</FormLabel>

                <Input
                  value={formData.shiftName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      shiftName: e.target.value,
                    }))
                  }
                  placeholder="Morning Shift"
                />
              </FormControl>

              <FormControl>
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

              <FormControl>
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

              <FormControl>
                <FormLabel>Slot Duration (Minutes)</FormLabel>

                <Input
                  type="number"
                  value={formData.slotDuration}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      slotDuration: Number(e.target.value),
                    }))
                  }
                />
              </FormControl>

              <Divider />

              <VStack width="100%" align="stretch">
                <HStack justify="space-between">
                  {/* <Text fontWeight="bold" fontSize="md">
                    Slots
                  </Text>

                  <Button
                    size="sm"
                    colorScheme="green"
                    onClick={() => {
                      setSelectedSlot(null);
                      setIsSlotModalOpen(true);
                    }}
                  >
                    Add Slot
                  </Button> */}
                  <HStack justify="space-between">
                    <Text fontWeight="bold" fontSize="md">
                      Slots
                    </Text>

                    <Text fontSize="sm" color="gray.500">
                      {shift ? "Generated slots" : "Preview of generated slots"}
                    </Text>
                  </HStack>
                </HStack>

                <Table size="sm">
                  <Thead>
                    <Tr>
                      <Th>Start</Th>
                      <Th>End</Th>
                      <Th>Status</Th>
                    </Tr>
                  </Thead>

                  <Tbody>
                    {shift
                      ? slots.map((slot) => (
                          <Tr key={slot.id}>
                            <Td>{formatTimeForInput(slot.startTime)}</Td>

                            <Td>{formatTimeForInput(slot.endTime)}</Td>

                            <Td>{slot.isBooked ? "Booked" : "Available"}</Td>
                          </Tr>
                        ))
                      : generatedSlots.map((slot, index) => (
                          <Tr key={index}>
                            <Td>{slot.start}</Td>
                            <Td>{slot.end}</Td>
                            <Td>Available</Td>
                          </Tr>
                        ))}

                    {((shift && slots.length === 0) ||
                      (!shift && generatedSlots.length === 0)) && (
                      <Tr>
                        <Td colSpan={3} textAlign="center">
                          No slots generated
                        </Td>
                      </Tr>
                    )}
                  </Tbody>
                </Table>
              </VStack>
            </VStack>
          </ModalBody>

          <ModalFooter gap={3}>
            {shift?.id && (
              <Button
                colorScheme="red"
                variant="outline"
                onClick={handleDelete}
                isLoading={loading}
              >
                Delete
              </Button>
            )}

            <Button variant="ghost" onClick={handleClose}>
              Cancel
            </Button>

            <Button
              colorScheme="blue"
              onClick={handleSubmit}
              isLoading={loading}
            >
              {shift ? "Update" : "Create"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
