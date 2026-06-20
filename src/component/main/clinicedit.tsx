"use client";

import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Grid,
  HStack,
  IconButton,
  Input,
  Select,
  Stack,
  Switch,
  Text,
  VStack,
  Divider,
  Textarea,
} from "@chakra-ui/react";

import { AddIcon, DeleteIcon } from "@chakra-ui/icons";
import { useState } from "react";

const days = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

export interface ClinicResponse {
  id: string;
  clinicName: string;
  address: string | null;
  clinicNumber: string | null;
  accountNumber: string | null;
  IFSCcode: string | null;
  createdAt: string;

  services: ClinicService[];

  schedules: ClinicSchedule[];

  document: ClinicDocument[];

  labwork: LaboratoryWork[];
}

<<<<<<< HEAD
=======
// ---------------------------------------------------
// SERVICES
// ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
export interface ClinicService {
  id: string;
  clinicId: string;
  serviceId: string;

  service: Service;
}

export interface Service {
  id: string;
  name: string;
  createdAt: string;
}

<<<<<<< HEAD
=======
// ---------------------------------------------------
// SCHEDULES
// ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
export interface ClinicSchedule {
  id: string;
  clinicId: string;
  dayOfWeek: DayOfWeek;
  createdAt: string;

  shifts: ClinicShift[];
}

export interface ClinicShift {
  id: string;
  scheduleId: string;
  shiftName: string | null;

  startTime: string;
  endTime: string;

  slotDuration: number;

  isActive: boolean;

  createdAt: string;

  slots: ClinicSlot[];
}

export interface ClinicSlot {
  id: string;

  startTime: string;
  endTime: string;

  isBooked: boolean;

  createdAt: string;

  shiftId: string;
}

<<<<<<< HEAD
=======
// ---------------------------------------------------
// DOCUMENTS
// ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
export interface ClinicDocument {
  id: string;

  entityType: "CLINIC";

  clinicId: string;

  docType: string;

  fileUrl: string;

  fileId: string;

  fileName: string;

  createdAt: string;

  updatedAt: string;
}

<<<<<<< HEAD
=======
// ---------------------------------------------------
// LABWORK
// ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
export interface LaboratoryWork {
  id?: string;

  [key: string]: any;
}

<<<<<<< HEAD
=======
// ---------------------------------------------------
// ENUMS
// ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

interface Props {
  initialData: ClinicResponse;
}

export default function ClinicEditor({ initialData }: Props) {
  const [clinic, setClinic] = useState<ClinicResponse>(initialData);

<<<<<<< HEAD
=======
  // ---------------------------------------------------
  // CLINIC BASIC INFO
  // ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
  const updateClinicField = (field: string, value: any) => {
    setClinic((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

<<<<<<< HEAD
=======
  // ---------------------------------------------------
  // SERVICES
  // ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
  const addService = () => {
    setClinic((prev: any) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          id: crypto.randomUUID(),
          service: {
            id: "",
            name: "",
          },
        },
      ],
    }));
  };

  const updateService = (index: number, field: string, value: string) => {
    const updated = [...clinic.services];

    updated[index] = {
      ...updated[index],
      service: {
        ...updated[index].service,
        [field]: value,
      },
    };

    setClinic((prev: any) => ({
      ...prev,
      services: updated,
    }));
  };

  const removeService = (index: number) => {
    const updated = clinic.services.filter((_: any, i: number) => i !== index);

    setClinic((prev: any) => ({
      ...prev,
      services: updated,
    }));
  };

<<<<<<< HEAD
=======
  // ---------------------------------------------------
  // SCHEDULES
  // ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
  const addSchedule = () => {
    setClinic((prev: any) => ({
      ...prev,
      schedules: [
        ...prev.schedules,
        {
          id: crypto.randomUUID(),
          dayOfWeek: "MONDAY",
          shifts: [],
        },
      ],
    }));
  };

  const updateScheduleDay = (index: number, day: DayOfWeek) => {
    const updated = [...clinic.schedules];

    updated[index].dayOfWeek = day;

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

  const removeSchedule = (index: number) => {
    const updated = clinic.schedules.filter((_: any, i: number) => i !== index);

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

<<<<<<< HEAD
=======
  // ---------------------------------------------------
  // SHIFTS
  // ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
  const addShift = (scheduleIndex: number) => {
    const updated = [...clinic.schedules];

    updated[scheduleIndex].shifts.push({
      id: crypto.randomUUID(),
      scheduleId: updated[scheduleIndex].id || "",
      shiftName: "",
      startTime: "09:00",
      endTime: "13:00",
      slotDuration: 15,
      isActive: true,
      slots: [],
      createdAt: new Date().toISOString(),
    });

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

  const updateShift = (
    scheduleIndex: number,
    shiftIndex: number,
    field: string,
    value: any,
  ) => {
    const updated = [...clinic.schedules];

<<<<<<< HEAD
=======
    // use a cast to any to allow dynamic field assignment without TS index signature error
>>>>>>> 6515a7e (Initial import)
    (updated[scheduleIndex].shifts[shiftIndex] as any)[field] = value;

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

  const removeShift = (scheduleIndex: number, shiftIndex: number) => {
    const updated = [...clinic.schedules];

    updated[scheduleIndex].shifts = updated[scheduleIndex].shifts.filter(
      (_: any, i: number) => i !== shiftIndex,
    );

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

<<<<<<< HEAD
=======
  // ---------------------------------------------------
  // SLOTS
  // ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
  const addSlot = (scheduleIndex: number, shiftIndex: number) => {
    const updated = [...clinic.schedules];

    updated[scheduleIndex].shifts[shiftIndex].slots.push({
      id: crypto.randomUUID(),
      startTime: "",
      endTime: "",
      isBooked: false,
      createdAt: "",
      shiftId: "",
    });

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

  const updateSlot = (
    scheduleIndex: number,
    shiftIndex: number,
    slotIndex: number,
    field: string,
    value: any,
  ) => {
    const updated = [...clinic.schedules];

    const slot = updated[scheduleIndex].shifts[shiftIndex].slots[slotIndex];
    (slot as any)[field] = value;

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

  const removeSlot = (
    scheduleIndex: number,
    shiftIndex: number,
    slotIndex: number,
  ) => {
    const updated = [...clinic.schedules];

    updated[scheduleIndex].shifts[shiftIndex].slots = updated[
      scheduleIndex
    ].shifts[shiftIndex].slots.filter((_: any, i: number) => i !== slotIndex);

    setClinic((prev: any) => ({
      ...prev,
      schedules: updated,
    }));
  };

<<<<<<< HEAD
=======
  // ---------------------------------------------------
  // SAVE
  // ---------------------------------------------------

>>>>>>> 6515a7e (Initial import)
  const handleSave = async () => {
    console.log(clinic);

    // await updateClinic(clinic)
  };

  return (
    <Box p={6}>
      <VStack spacing={6} align="stretch">
<<<<<<< HEAD
=======
        {/* ------------------------------------------------ */}
        {/* BASIC INFO */}
        {/* ------------------------------------------------ */}

>>>>>>> 6515a7e (Initial import)
        <Card>
          <CardBody>
            <Text fontSize="xl" fontWeight="bold" mb={5}>
              Clinic Information
            </Text>

            <Grid templateColumns="repeat(2,1fr)" gap={4}>
              <Input
                placeholder="Clinic Name"
                value={clinic.clinicName || ""}
                onChange={(e) =>
                  updateClinicField("clinicName", e.target.value)
                }
              />

              <Input
                placeholder="Clinic Number"
                value={clinic.clinicNumber || ""}
                onChange={(e) =>
                  updateClinicField("clinicNumber", e.target.value)
                }
              />

              <Input
                placeholder="Account Number"
                value={clinic.accountNumber || ""}
                onChange={(e) =>
                  updateClinicField("accountNumber", e.target.value)
                }
              />

              <Input
                placeholder="IFSC Code"
                value={clinic.IFSCcode || ""}
                onChange={(e) => updateClinicField("IFSCcode", e.target.value)}
              />
            </Grid>

            <Textarea
              mt={4}
              placeholder="Address"
              value={clinic.address || ""}
              onChange={(e) => updateClinicField("address", e.target.value)}
            />
          </CardBody>
        </Card>

<<<<<<< HEAD
=======
        {/* ------------------------------------------------ */}
        {/* SERVICES */}
        {/* ------------------------------------------------ */}

>>>>>>> 6515a7e (Initial import)
        <Card>
          <CardBody>
            <Flex justify="space-between" mb={5}>
              <Text fontSize="xl" fontWeight="bold">
                Services
              </Text>

              <Button leftIcon={<AddIcon />} onClick={addService}>
                Add Service
              </Button>
            </Flex>

            <Stack spacing={4}>
              {clinic.services?.map((serviceItem: any, index: number) => (
                <Flex key={index} gap={3}>
                  <Input
                    placeholder="Service Name"
                    value={serviceItem.service?.name || ""}
                    onChange={(e) =>
                      updateService(index, "name", e.target.value)
                    }
                  />

                  <IconButton
                    aria-label="delete"
                    icon={<DeleteIcon />}
                    colorScheme="red"
                    onClick={() => removeService(index)}
                  />
                </Flex>
              ))}
            </Stack>
          </CardBody>
        </Card>

<<<<<<< HEAD
=======
        {/* ------------------------------------------------ */}
        {/* SCHEDULES */}
        {/* ------------------------------------------------ */}

>>>>>>> 6515a7e (Initial import)
        <Card>
          <CardBody>
            <Flex justify="space-between" mb={5}>
              <Text fontSize="xl" fontWeight="bold">
                Schedule Management
              </Text>

              <Button leftIcon={<AddIcon />} onClick={addSchedule}>
                Add Day
              </Button>
            </Flex>

            <Stack spacing={6}>
              {clinic.schedules?.map((schedule: any, scheduleIndex: number) => (
                <Box key={schedule.id} borderWidth="1px" rounded="lg" p={4}>
                  {/* DAY HEADER */}

                  <Flex justify="space-between" mb={4}>
                    <HStack>
                      <Select
                        value={schedule.dayOfWeek}
                        onChange={(e) =>
                          updateScheduleDay(
                            scheduleIndex,
                            e.target.value as DayOfWeek,
                          )
                        }
                      >
                        {days.map((day) => (
                          <option key={day} value={day}>
                            {day}
                          </option>
                        ))}
                      </Select>

                      <Button
                        size="sm"
                        leftIcon={<AddIcon />}
                        onClick={() => addShift(scheduleIndex)}
                      >
                        Add Shift
                      </Button>
                    </HStack>

                    <IconButton
                      aria-label="delete"
                      icon={<DeleteIcon />}
                      colorScheme="red"
                      onClick={() => removeSchedule(scheduleIndex)}
                    />
                  </Flex>

                  <Divider mb={5} />

                  {/* SHIFTS */}

                  <Stack spacing={5}>
                    {schedule.shifts?.map((shift: any, shiftIndex: number) => (
                      <Box key={shift.id} borderWidth="1px" rounded="md" p={4}>
                        <Flex justify="space-between" mb={4}>
                          <Text fontWeight="bold">Shift</Text>

                          <IconButton
                            aria-label="delete"
                            size="sm"
                            icon={<DeleteIcon />}
                            colorScheme="red"
                            onClick={() =>
                              removeShift(scheduleIndex, shiftIndex)
                            }
                          />
                        </Flex>

                        <Grid templateColumns="repeat(5,1fr)" gap={3}>
                          <Input
                            placeholder="Shift Name"
                            value={shift.shiftName || ""}
                            onChange={(e) =>
                              updateShift(
                                scheduleIndex,
                                shiftIndex,
                                "shiftName",
                                e.target.value,
                              )
                            }
                          />

                          <Input
                            type="time"
                            value={shift.startTime}
                            onChange={(e) =>
                              updateShift(
                                scheduleIndex,
                                shiftIndex,
                                "startTime",
                                e.target.value,
                              )
                            }
                          />

                          <Input
                            type="time"
                            value={shift.endTime}
                            onChange={(e) =>
                              updateShift(
                                scheduleIndex,
                                shiftIndex,
                                "endTime",
                                e.target.value,
                              )
                            }
                          />

                          <Input
                            type="number"
                            placeholder="Slot Duration"
                            value={shift.slotDuration}
                            onChange={(e) =>
                              updateShift(
                                scheduleIndex,
                                shiftIndex,
                                "slotDuration",
                                Number(e.target.value),
                              )
                            }
                          />

                          <Flex align="center" gap={2}>
                            <Switch
                              isChecked={shift.isActive}
                              onChange={(e) =>
                                updateShift(
                                  scheduleIndex,
                                  shiftIndex,
                                  "isActive",
                                  e.target.checked,
                                )
                              }
                            />

                            <Text>Active</Text>
                          </Flex>
                        </Grid>

                        {/* SLOTS */}

                        <Box mt={5}>
                          <Flex justify="space-between" mb={4}>
                            <Text fontWeight="semibold">Slots</Text>

                            <Button
                              size="sm"
                              leftIcon={<AddIcon />}
                              onClick={() => addSlot(scheduleIndex, shiftIndex)}
                            >
                              Add Slot
                            </Button>
                          </Flex>

                          <Stack spacing={3}>
                            {shift.slots?.map(
                              (slot: any, slotIndex: number) => (
                                <Grid
                                  key={slot.id}
                                  templateColumns="repeat(4,1fr)"
                                  gap={3}
                                >
                                  <Input
                                    type="datetime-local"
                                    value={slot.startTime}
                                    onChange={(e) =>
                                      updateSlot(
                                        scheduleIndex,
                                        shiftIndex,
                                        slotIndex,
                                        "startTime",
                                        e.target.value,
                                      )
                                    }
                                  />

                                  <Input
                                    type="datetime-local"
                                    value={slot.endTime}
                                    onChange={(e) =>
                                      updateSlot(
                                        scheduleIndex,
                                        shiftIndex,
                                        slotIndex,
                                        "endTime",
                                        e.target.value,
                                      )
                                    }
                                  />

                                  <Flex align="center" gap={2}>
                                    <Switch
                                      isChecked={slot.isBooked}
                                      onChange={(e) =>
                                        updateSlot(
                                          scheduleIndex,
                                          shiftIndex,
                                          slotIndex,
                                          "isBooked",
                                          e.target.checked,
                                        )
                                      }
                                    />

                                    <Text>Booked</Text>
                                  </Flex>

                                  <IconButton
                                    aria-label="delete"
                                    icon={<DeleteIcon />}
                                    colorScheme="red"
                                    onClick={() =>
                                      removeSlot(
                                        scheduleIndex,
                                        shiftIndex,
                                        slotIndex,
                                      )
                                    }
                                  />
                                </Grid>
                              ),
                            )}
                          </Stack>
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          </CardBody>
        </Card>

<<<<<<< HEAD
=======
        {/* ------------------------------------------------ */}
        {/* SAVE */}
        {/* ------------------------------------------------ */}

>>>>>>> 6515a7e (Initial import)
        <Flex justify="end">
          <Button colorScheme="blue" size="lg" onClick={handleSave}>
            Save Clinic
          </Button>
        </Flex>
      </VStack>
    </Box>
  );
}
