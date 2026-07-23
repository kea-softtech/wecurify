"use client";

import {
  Badge,
  Box,
  Button,
  Divider,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Switch,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

import { generateSlotPreview } from "@/src/lib/helperfunction";
import {
  ClinicScheduleFormData,
  ShiftFormData,
} from "../../interfaces/wecurify";

// export interface ShiftFormData {
//   id?: string;
//   shiftName?: string;
//   startTime: string;
//   endTime: string;
//   slotDuration: number;
//   isActive: boolean;
// }

// export interface ClinicScheduleFormData {
//   id?: string;
//   clinicId: string;
//   dayOfWeek: string;
//   shifts: ShiftFormData[];
// }

interface Props {
  isOpen: boolean;
  onClose: () => void;
  clinicId: string;
  schedule?: ClinicScheduleFormData;
  onSubmitSchedule: (data: ClinicScheduleFormData) => Promise<void>;
}

export default function ClinicScheduleModal({
  isOpen,
  onClose,
  clinicId,
  schedule,
  onSubmitSchedule,
}: Props) {
  const [dayOfWeek, setDayOfWeek] = useState("MONDAY");

  const [shifts, setShifts] = useState<ShiftFormData[]>([]);

  useEffect(() => {
    if (schedule) {
      setDayOfWeek(schedule.dayOfWeek);
      setShifts(schedule.shifts);
    } else {
      setDayOfWeek("MONDAY");
      setShifts([]);
    }
  }, [schedule, isOpen]);

  const addShift = () => {
    setShifts((prev) => [
      ...prev,
      {
        shiftName: "",
        startTime: "",
        endTime: "",
        slotDuration: 15,
        isActive: true,
      },
    ]);
  };

  const removeShift = (index: number) => {
    setShifts((prev) => prev.filter((_, i) => i !== index));
  };

  const updateShift = (
    index: number,
    field: keyof ShiftFormData,
    value: string | number | boolean,
  ) => {
    setShifts((prev) =>
      prev.map((shift, i) =>
        i === index
          ? {
              ...shift,
              [field]: value,
            }
          : shift,
      ),
    );
  };

  const handleSave = async () => {
    await onSubmitSchedule({
      id: schedule?.id,
      clinicId,
      dayOfWeek,
      shifts,
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl" scrollBehavior="inside">
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>
          {schedule?.id ? "Edit Clinic Schedule" : "Add Clinic Schedule"}
        </ModalHeader>

        <ModalCloseButton />

        <ModalBody>
          <VStack align="stretch" spacing={6}>
            <Box>
              <Text mb={2} fontWeight="600">
                Day Of Week
              </Text>

              <Select
                value={dayOfWeek}
                onChange={(e) => setDayOfWeek(e.target.value)}
              >
                <option value="MONDAY">Monday</option>
                <option value="TUESDAY">Tuesday</option>
                <option value="WEDNESDAY">Wednesday</option>
                <option value="THURSDAY">Thursday</option>
                <option value="FRIDAY">Friday</option>
                <option value="SATURDAY">Saturday</option>
                <option value="SUNDAY">Sunday</option>
              </Select>
            </Box>

            <Divider />

            <HStack justify="space-between">
              <Text fontSize="lg" fontWeight="bold">
                Shifts
              </Text>

              <Button colorScheme="blue" size="sm" onClick={addShift}>
                Add Shift
              </Button>
            </HStack>

            {shifts.map((shift, index) => (
              <Box
                key={shift.id ?? index}
                borderWidth="1px"
                borderRadius="lg"
                p={4}
              >
                <VStack spacing={4} align="stretch">
                  <Input
                    placeholder="Shift Name"
                    value={shift.shiftName ?? ""}
                    onChange={(e) =>
                      updateShift(index, "shiftName", e.target.value)
                    }
                  />

                  <HStack>
                    <Input
                      type="time"
                      value={shift.startTime}
                      onChange={(e) =>
                        updateShift(index, "startTime", e.target.value)
                      }
                    />

                    <Input
                      type="time"
                      value={shift.endTime}
                      onChange={(e) =>
                        updateShift(index, "endTime", e.target.value)
                      }
                    />

                    <Input
                      type="number"
                      min={1}
                      value={shift.slotDuration}
                      onChange={(e) =>
                        updateShift(
                          index,
                          "slotDuration",
                          Number(e.target.value),
                        )
                      }
                    />
                  </HStack>

                  <HStack justify="space-between">
                    <HStack>
                      <Text>Active</Text>

                      <Switch
                        isChecked={shift.isActive}
                        onChange={(e) =>
                          updateShift(index, "isActive", e.target.checked)
                        }
                      />
                    </HStack>

                    <Button
                      size="sm"
                      colorScheme="red"
                      onClick={() => removeShift(index)}
                    >
                      Remove
                    </Button>
                  </HStack>

                  <Box>
                    <Text mb={2} fontWeight="600">
                      Generated Slots
                    </Text>

                    <Wrap>
                      {generateSlotPreview(
                        shift.startTime,
                        shift.endTime,
                        shift.slotDuration,
                      ).map((slot) => (
                        <WrapItem key={slot}>
                          <Badge p={2} borderRadius="md">
                            {slot}
                          </Badge>
                        </WrapItem>
                      ))}
                    </Wrap>
                  </Box>
                </VStack>
              </Box>
            ))}
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button mr={3} onClick={onClose}>
            Cancel
          </Button>

          <Button
            colorScheme="green"
            onClick={handleSave}
            isDisabled={shifts.length === 0}
          >
            {schedule?.id ? "Update Schedule" : "Create Schedule"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
