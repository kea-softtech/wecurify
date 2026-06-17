"use client";

import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  HStack,
  IconButton,
  Input,
  Switch,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";

import { AddIcon, DeleteIcon, EditIcon, TimeIcon } from "@chakra-ui/icons";
import { MdCalendarMonth } from "react-icons/md";
import ClinicScheduleModal from "./schedulemodal";
import {
  ClinicSchedulePayload,
  ClinicShiftPayload,
  ClinicSlot,
  formatDate,
  formatTime,
  ShiftIB,
  ShiftPayload,
} from "../../constants/wecurify";
import { useState } from "react";
import {
  createClinicSchedule,
  deleteShift,
  getClinicScheduleById,
} from "@/src/app/api/clinicapi";
import ShiftModal from "./shiftmodal";
import SlotEditorModal from "./sloteditor";

interface ClinicScheduleProps {
  clinic: any;
  clinicId?: string;
}

export default function ClinicSchedule({
  clinic,
  clinicId,
}: ClinicScheduleProps) {
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [schedules, setSchedules] = useState<ClinicSchedulePayload[]>([]);
  const [loading, setLoading] = useState(false);

  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);

  const [selectedSchedule, setSelectedSchedule] =
    useState<ClinicSchedulePayload | null>(null);

  const [selectedShift, setSelectedShift] = useState<ShiftIB | null>(null);

  // const [selectedShift, setSelectedShift] = useState<ClinicShiftPayload | null>(
  //   null,
  // );

  const [isSlotEditorOpen, setIsSlotEditorOpen] = useState(false);

  const fetchSchedules = async () => {
    try {
      const res = await getClinicScheduleById(clinicId!);
      setSchedules(res.data);
    } catch (error) {}
  };
  const handleCreateSchedule = async (data: any) => {
    try {
      const payload: ClinicSchedulePayload = {
        ...data,
        dayOfWeek: (data.dayOfWeek || "").toString().toUpperCase(),
      } as ClinicSchedulePayload;

      await createClinicSchedule(payload);

      fetchSchedules();
      setIsScheduleModalOpen(false);
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async (shiftId: string) => {
    try {
      setLoading(true);

      await deleteShift(shiftId);
      fetchSchedules();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Box
        bg="white"
        p={5}
        borderRadius="xl"
        border="1px solid"
        borderColor="gray.200"
      >
        <Flex justify="space-between" mb={6}>
          <Text fontSize="2xl" fontWeight="bold">
            Clinic Schedules
          </Text>

          <Button
            leftIcon={<AddIcon />}
            onClick={() => setIsScheduleModalOpen(true)}
            colorScheme="green"
          >
            Add Schedule
          </Button>
        </Flex>

        <Accordion allowMultiple defaultIndex={[0]}>
          {clinic?.schedules?.map((schedule: any) => (
            <AccordionItem
              key={schedule.id}
              border="1px solid"
              borderColor="gray.200"
              borderRadius="lg"
              mb={4}
              overflow="hidden"
            >
              <AccordionButton bg="gray.100" py={4}>
                <Box flex="1" textAlign="left">
                  <HStack>
                    <Text fontWeight="bold">{schedule.dayOfWeek}</Text>

                    <Badge colorScheme="green">
                      {schedule.shifts.length} Shifts
                    </Badge>
                  </HStack>
                </Box>

                <AccordionIcon />
              </AccordionButton>

              <AccordionPanel bg="white">
                <Button
                  size="sm"
                  colorScheme="blue"
                  leftIcon={<AddIcon />}
                  mb={5}
                  onClick={() => {
                    setSelectedSchedule(schedule);
                    setSelectedShift(null); // Add mode
                    setIsShiftModalOpen(true);
                  }}
                >
                  Add Shift
                </Button>

                <VStack spacing={5} align="stretch">
                  {schedule.shifts.map((shift: ShiftIB) => (
                    <Box
                      key={shift.id}
                      border="1px solid"
                      borderColor="gray.200"
                      borderRadius="lg"
                      p={5}
                    >
                      {/* HEADER */}
                      <Flex justify="space-between" mb={5}>
                        <HStack>
                          <Text fontWeight="bold">{shift.shiftName}</Text>

                          <Switch
                            colorScheme="green"
                            isChecked={shift.isActive}
                          />
                        </HStack>

                        <HStack>
                          <IconButton
                            aria-label="Manage Slots"
                            icon={<TimeIcon />}
                            colorScheme="purple"
                            onClick={() => {
                              setSelectedShift(shift);
                              setIsSlotEditorOpen(true);
                            }}
                          />
                          <IconButton
                            aria-label="edit"
                            icon={<EditIcon />}
                            size="sm"
                            onClick={() => {
                              setSelectedShift(shift);
                              setIsShiftModalOpen(true);
                            }}
                          />

                          <IconButton
                            aria-label="delete"
                            icon={<DeleteIcon />}
                            size="sm"
                            colorScheme="red"
                            onClick={() => {
                              handleDelete(shift.id);
                            }}
                          />
                        </HStack>
                      </Flex>

                      {/* FORM */}
                      <Grid
                        templateColumns={{
                          base: "1fr",
                          md: "repeat(4,1fr)",
                        }}
                        gap={4}
                      >
                        <Input
                          placeholder="Shift Name"
                          defaultValue={shift.shiftName}
                        />

                        <Input type="time" defaultValue={shift.startTime} />

                        <Input type="time" defaultValue={shift.endTime} />

                        <Input
                          type="number"
                          placeholder="Slot Duration"
                          defaultValue={shift.slotDuration}
                        />
                      </Grid>

                      {/* SLOT PREVIEW */}
                      <Box mt={6}>
                        <Text fontWeight="semibold" mb={3}>
                          Generated Slots
                        </Text>

                        <Flex wrap="wrap" gap={2}>
                          {shift.slots.map((slot: ClinicSlot, idx: number) => (
                            <Box
                              key={idx}
                              px={3}
                              py={2}
                              borderRadius="md"
                              bg="blue.50"
                              border="1px solid"
                              borderColor="blue.200"
                              fontSize="sm"
                            >
                              {formatTime(slot.startTime)}
                              {" - "}
                              {formatTime(slot.endTime)}
                            </Box>
                          ))}
                        </Flex>
                      </Box>

                      {/* <Divider my={5} />

                      <Flex justify="flex-end">
                        <Button size="sm" colorScheme="blue">
                          Update Shift
                        </Button>
                      </Flex> */}
                    </Box>
                  ))}
                </VStack>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Box>

      <ClinicScheduleModal
        clinicId={clinicId!}
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSubmitSchedule={handleCreateSchedule}
      />

      <ShiftModal
        isOpen={isShiftModalOpen}
        onClose={() => {
          setIsShiftModalOpen(false);
          setSelectedSchedule(null);
          setSelectedShift(null);
        }}
        scheduleId={selectedSchedule?.id ?? ""}
        shift={
          selectedShift
            ? { ...selectedShift, scheduleId: selectedSchedule?.id ?? "" }
            : null
        }
        onSuccess={fetchSchedules}
      />

      <SlotEditorModal
        isOpen={isSlotEditorOpen}
        onClose={() => {
          setIsSlotEditorOpen(false);
          setSelectedShift(null);
        }}
        shiftId={selectedShift?.id ?? ""}
        onSuccess={async () => {
          await fetchSchedules();
        }}
      />
    </>
  );
}
