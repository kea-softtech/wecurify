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
  deleteSlot,
  getSlotByShiftId,
  getShiftBySchedule,
} from "@/src/app/api/clinicapi";
import { ClinicShiftPayload, ClinicSlot } from "../../constants/wecurify";
import { formatTimeForInput } from "@/src/lib/helperfunction";
import SlotModal from "./shiftslotmodal";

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
  const [selectedSlot, setSelectedSlot] = useState<ClinicSlot | null>(null);

  const [isSlotModalOpen, setIsSlotModalOpen] = useState(false);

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

  const fetchSlots = async () => {
    try {
      const res = await getSlotByShiftId(shift?.id!);
      const schedule = await getShiftBySchedule(scheduleId);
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
        fetchSlots();
      } else {
        await createShift({
          scheduleId,
          shiftName: formData.shiftName,
          startTime: formData.startTime,
          endTime: formData.endTime,
          slotDuration: formData.slotDuration,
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

  const handleDeleteSlot = async (slotId: string) => {
    try {
      await deleteSlot(slotId);
      fetchSlots();
      await onSuccess();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditSlot = (slotId: string) => {
    console.log("edit slot", slotId);

    // open SlotModal here later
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
                  <Text fontWeight="bold" fontSize="md">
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
                  </Button>
                </HStack>

                <TableContainer
                  borderWidth="1px"
                  borderRadius="md"
                  maxH="250px"
                  overflowY="auto"
                >
                  <Table size="sm">
                    <Thead>
                      <Tr>
                        <Th>Start</Th>
                        <Th>End</Th>
                        <Th>Booked</Th>
                        <Th>Actions</Th>
                      </Tr>
                    </Thead>

                    <Tbody>
                      {slots.map((slot) => (
                        <Tr key={slot.id}>
                          <Td>{formatTimeForInput(slot.startTime)}</Td>

                          <Td>{formatTimeForInput(slot.endTime)}</Td>

                          <Td>{slot.isBooked ? "Yes" : "No"}</Td>

                          <Td>
                            <HStack>
                              <IconButton
                                aria-label="Edit Slot"
                                icon={<EditIcon />}
                                size="xs"
                                colorScheme="blue"
                                onClick={() => {
                                  setSelectedSlot(slot);
                                  setIsSlotModalOpen(true);
                                }}
                              />

                              <IconButton
                                size="xs"
                                aria-label="Delete Slot"
                                icon={<DeleteIcon />}
                                colorScheme="red"
                                onClick={() => handleDeleteSlot(slot.id)}
                              />
                            </HStack>
                          </Td>
                        </Tr>
                      ))}

                      {slots.length === 0 && (
                        <Tr>
                          <Td colSpan={4} textAlign="center">
                            No slots found
                          </Td>
                        </Tr>
                      )}
                    </Tbody>
                  </Table>
                </TableContainer>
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

      <SlotModal
        isOpen={isSlotModalOpen}
        onClose={() => {
          setIsSlotModalOpen(false);
          setSelectedSlot(null);
        }}
        shiftId={shift?.id ?? ""}
        slot={selectedSlot}
        onSuccess={async () => {
          await onSuccess();
        }}
      />
    </>
  );
}
