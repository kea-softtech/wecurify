"use client";

import {
  ClinicSchedule,
  ClinicSlot,
  createClinicSchedule,
  DayOfWeek,
  updateClinicSchedule,
} from "@/src/app/api/scheduleapi";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  Grid,
  GridItem,
  FormControl,
  FormLabel,
  Input,
  NumberInput,
  NumberInputField,
  Select,
  Text,
  VStack,
  Box,
  Divider,
  useToast,
} from "@chakra-ui/react";

import { useEffect, useMemo, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;

  mode: "add" | "edit";

  clinicId: string;

  schedule: ClinicSchedule | null;

  onSuccess: () => void;
}
const SessionModal = ({
  isOpen,
  onClose,
  mode,
  clinicId,
  schedule,
  onSuccess,
}: Props) => {
  const toast = useToast();
  const [form, setForm] = useState<{
    dayOfWeek: DayOfWeek;
    startTime: string;
    endTime: string;
    slotDuration: number;
    consultationFee: number;
  }>({
    dayOfWeek: "MONDAY",
    startTime: "",
    endTime: "",
    slotDuration: 20,
    consultationFee: 0,
  });
  useEffect(() => {
    if (!schedule) return;

    setForm({
      dayOfWeek: schedule.dayOfWeek,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      slotDuration: schedule.slotDuration,
      consultationFee: schedule.consultationFee,
    });
  }, [schedule]);
  const generatedSlots = useMemo(() => {
    if (!form.startTime || !form.endTime) return [];

    const slots: ClinicSlot[] = [];

    const [sh, sm] = form.startTime.split(":").map(Number);
    const [eh, em] = form.endTime.split(":").map(Number);

    let current = sh * 60 + sm;
    const end = eh * 60 + em;

    while (current + form.slotDuration <= end) {
      const startHour = Math.floor(current / 60);
      const startMin = current % 60;

      const next = current + form.slotDuration;

      const endHour = Math.floor(next / 60);
      const endMin = next % 60;

      slots.push({
        startTime: `${String(startHour).padStart(2, "0")}:${String(startMin).padStart(2, "0")}`,
        endTime: `${String(endHour).padStart(2, "0")}:${String(endMin).padStart(2, "0")}`,
      });

      current = next;
    }

    return slots;
  }, [form]);
  const handleSave = async () => {
    try {
      const payload = {
        clinicId,
        dayOfWeek: form.dayOfWeek,
        startTime: form.startTime,
        endTime: form.endTime,
        slotDuration: form.slotDuration,
        consultationFee: form.consultationFee,
      };

      console.log(payload);
      if (mode === "add") {
        await createClinicSchedule(payload);
      } else {
        await updateClinicSchedule({
          id: schedule?.id,
          ...payload,
        });
      }

      toast({
        title: mode === "add" ? "Schedule Added" : "Schedule Updated",
        status: "success",
      });

      onSuccess();
    } catch {
      toast({
        title: "Something went wrong",
        status: "error",
      });
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl">
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>
          {mode === "add" ? "Add Schedule" : "Update Schedule"}
        </ModalHeader>

        <ModalCloseButton />
        <ModalBody>
          <Grid templateColumns="repeat(2,1fr)" gap={5}>
            <GridItem>
              <FormControl>
                <FormLabel>Day</FormLabel>

                <Input value={form.dayOfWeek} isReadOnly />
              </FormControl>
            </GridItem>
            <GridItem>
              <FormControl>
                <FormLabel>Consultation Fee</FormLabel>

                <NumberInput
                  value={form.consultationFee}
                  onChange={(_, value) =>
                    setForm({
                      ...form,
                      consultationFee: value,
                    })
                  }
                >
                  <NumberInputField />
                </NumberInput>
              </FormControl>
            </GridItem>
            <GridItem>
              <FormControl>
                <FormLabel>Start Time</FormLabel>

                <Input
                  type="time"
                  value={form.startTime}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      startTime: e.target.value,
                    })
                  }
                />
              </FormControl>
            </GridItem>
            <GridItem>
              <FormControl>
                <FormLabel>End Time</FormLabel>

                <Input
                  type="time"
                  value={form.endTime}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      endTime: e.target.value,
                    })
                  }
                />
              </FormControl>
            </GridItem>
            <GridItem>
              <FormControl>
                <FormLabel>Slot Duration</FormLabel>

                <Select
                  value={form.slotDuration}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      slotDuration: Number(e.target.value),
                    })
                  }
                >
                  <option value={10}>10 min</option>

                  <option value={15}>15 min</option>

                  <option value={20}>20 min</option>

                  <option value={30}>30 min</option>

                  <option value={45}>45 min</option>

                  <option value={60}>60 min</option>
                </Select>
              </FormControl>
            </GridItem>
          </Grid>
          <Divider my={6} />
          <Text fontWeight="bold" mb={3}>
            Generated Slots
          </Text>
          <VStack align="stretch" spacing={2} maxH="250px" overflowY="auto">
            {generatedSlots.map((slot, index) => (
              <Box
                key={index}
                p={3}
                rounded="lg"
                bg="gray.50"
                borderWidth="1px"
              >
                <Text>
                  {slot.startTime}

                  {" - "}

                  {slot.endTime}
                </Text>
              </Box>
            ))}
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button mr={3} variant="ghost" onClick={onClose}>
            Cancel
          </Button>

          <Button colorScheme="blue" onClick={handleSave}>
            {mode === "add" ? "Save" : "Update"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default SessionModal;
