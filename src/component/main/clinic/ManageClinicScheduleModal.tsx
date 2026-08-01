"use client";

import {
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  IconButton,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Spacer,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";

import { AddIcon, DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useMemo, useState } from "react";

import { ClinicSchedule, WEEK_DAYS } from "@/src/app/api/scheduleapi";
import SessionModal from "./SessionModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  clinicId: string;
  schedules: ClinicSchedule[];

  onDelete: (id: string) => void;

  onRefresh: () => void;
}
const ManageClinicScheduleModal = ({
  isOpen,
  onClose,
  clinicId,
  schedules,
  onDelete,
  onRefresh,
}: Props) => {
  const {
    isOpen: isSessionOpen,
    onOpen: onSessionOpen,
    onClose: onSessionClose,
  } = useDisclosure();

  const [mode, setMode] = useState<"add" | "edit">("add");

  const [selectedSchedule, setSelectedSchedule] =
    useState<ClinicSchedule | null>(null);
  const scheduleMap = useMemo(() => {
    const map: Record<string, ClinicSchedule> = {};

    schedules.forEach((item) => {
      map[item.dayOfWeek] = item;
    });

    return map;
  }, [schedules]);

  const handleAdd = (day: string) => {
    setMode("add");

    setSelectedSchedule({
      clinicId,
      dayOfWeek: day as any,
      startTime: "",
      endTime: "",
      slotDuration: 20,
      consultationFee: 0,
    });

    onSessionOpen();
  };
  const handleEdit = (schedule: ClinicSchedule) => {
    setMode("edit");

    setSelectedSchedule(schedule);

    onSessionOpen();
  };
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="2xl">
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>Manage Clinic Schedule</ModalHeader>

          <ModalCloseButton />

          <ModalBody pb={6}>
            <VStack spacing={3} align="stretch">
              {WEEK_DAYS.map((day) => {
                const schedule = scheduleMap[day];

                return (
                  <Flex
                    key={day}
                    p={4}
                    borderWidth="1px"
                    rounded="lg"
                    align="center"
                  >
                    <Box>
                      <Text fontWeight="bold">{day}</Text>

                      {schedule ? (
                        <Text fontSize="sm" color="gray.500">
                          {schedule.startTime}
                          {" - "}
                          {schedule.endTime}
                        </Text>
                      ) : (
                        <Text fontSize="sm" color="gray.400">
                          Not Configured
                        </Text>
                      )}
                    </Box>
                    <Spacer />

                    {schedule && (
                      <Badge colorScheme="green" fontSize="13px">
                        ₹ {schedule.consultationFee}
                      </Badge>
                    )}
                    <HStack ml={6}>
                      {schedule ? (
                        <>
                          <IconButton
                            aria-label="Edit"
                            icon={<EditIcon />}
                            colorScheme="blue"
                            variant="ghost"
                            onClick={() => handleEdit(schedule)}
                          />

                          <IconButton
                            aria-label="Delete"
                            icon={<DeleteIcon />}
                            colorScheme="red"
                            variant="ghost"
                            onClick={() => onDelete(schedule.id!)}
                          />
                        </>
                      ) : (
                        <Button
                          leftIcon={<AddIcon />}
                          colorScheme="blue"
                          size="sm"
                          onClick={() => handleAdd(day)}
                        >
                          Add
                        </Button>
                      )}
                    </HStack>
                  </Flex>
                );
              })}
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
      <SessionModal
        isOpen={isSessionOpen}
        onClose={onSessionClose}
        clinicId={clinicId}
        mode={mode}
        schedule={selectedSchedule}
        onSuccess={() => {
          onRefresh();
          onSessionClose();
        }}
      />
    </>
  );
};

export default ManageClinicScheduleModal;
