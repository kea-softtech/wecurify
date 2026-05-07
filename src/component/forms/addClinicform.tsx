"use client";

import {
  insertClinic,
  DAYS,
  ClinicPayload,
  Shift,
} from "@/src/app/api/clinicapi";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Heading,
  Checkbox,
  CheckboxGroup,
  SimpleGrid,
  useToast,
  IconButton,
  Text,
  Divider,
} from "@chakra-ui/react";

import { AddIcon, DeleteIcon } from "@chakra-ui/icons";
import { useState } from "react";

type Service = {
  id: string;
  name: string;
};

export default function ClinicForm({ services }: { services: Service[] }) {
  const toast = useToast();

  const initialSchedules = DAYS.map((day) => ({
    dayOfWeek: day,
    shifts: [],
  }));

  const [form, setForm] = useState<ClinicPayload>({
    clinicName: "",
    address: "",
    clinicNumber: "",
    accountNumber: "",
    IFSCcode: "",
    services: [],
    schedules: initialSchedules,
  });

  // ----------------------------------------
  // BASIC INPUT CHANGE
  // ----------------------------------------

  const handleChange = (field: keyof ClinicPayload, value: any) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ----------------------------------------
  // ADD SHIFT
  // ----------------------------------------

  const addShift = (dayIndex: number) => {
    const updatedSchedules = [...form.schedules];

    updatedSchedules[dayIndex].shifts.push({
      shiftName: "",
      startTime: "",
      endTime: "",
      slotDuration: 15,
    });

    setForm((prev) => ({
      ...prev,
      schedules: updatedSchedules,
    }));
  };

  // ----------------------------------------
  // UPDATE SHIFT
  // ----------------------------------------

  const updateShift = (
    dayIndex: number,
    shiftIndex: number,
    field: keyof Shift,
    value: string | number,
  ) => {
    const updatedSchedules = [...form.schedules];

    updatedSchedules[dayIndex].shifts[shiftIndex] = {
      ...updatedSchedules[dayIndex].shifts[shiftIndex],
      [field]: value,
    };

    setForm((prev) => ({
      ...prev,
      schedules: updatedSchedules,
    }));
  };

  // ----------------------------------------
  // REMOVE SHIFT
  // ----------------------------------------

  const removeShift = (dayIndex: number, shiftIndex: number) => {
    const updatedSchedules = [...form.schedules];

    updatedSchedules[dayIndex].shifts = updatedSchedules[
      dayIndex
    ].shifts.filter((_, i) => i !== shiftIndex);

    setForm((prev) => ({
      ...prev,
      schedules: updatedSchedules,
    }));
  };

  // ----------------------------------------
  // SUBMIT
  // ----------------------------------------

  const handleSubmit = async () => {
    if (!form.clinicName.trim()) {
      toast({
        title: "Clinic name is required",
        status: "error",
      });

      return;
    }

    const filteredSchedules = form.schedules.filter(
      (schedule) => schedule.shifts.length > 0,
    );

    const payload: ClinicPayload = {
      ...form,
      schedules: filteredSchedules,
    };

    try {
      await insertClinic(payload);

      toast({
        title: "Clinic created successfully",
        status: "success",
      });

      // RESET

      setForm({
        clinicName: "",
        address: "",
        clinicNumber: "",
        accountNumber: "",
        IFSCcode: "",
        services: [],
        schedules: DAYS.map((day) => ({
          dayOfWeek: day,
          shifts: [],
        })),
      });
    } catch (error) {
      console.error(error);

      toast({
        title: "Something went wrong",
        status: "error",
      });
    }
  };

  return (
    <Box maxW="1200px" mx="auto" p={6}>
      <Heading size="lg" mb={6}>
        Add Clinic
      </Heading>

      <Stack spacing={6}>
        {/* ====================================== */}
        {/* CLINIC INFO */}
        {/* ====================================== */}

        <Box borderWidth="1px" borderRadius="lg" p={5}>
          <Stack spacing={5}>
            <Heading size="md">Clinic Information</Heading>

            <FormControl isRequired>
              <FormLabel>Clinic Name</FormLabel>

              <Input
                value={form.clinicName}
                onChange={(e) => handleChange("clinicName", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Address</FormLabel>

              <Input
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Clinic Number</FormLabel>

              <Input
                value={form.clinicNumber}
                onChange={(e) => handleChange("clinicNumber", e.target.value)}
              />
            </FormControl>

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              <FormControl>
                <FormLabel>Account Number</FormLabel>

                <Input
                  value={form.accountNumber}
                  onChange={(e) =>
                    handleChange("accountNumber", e.target.value)
                  }
                />
              </FormControl>

              <FormControl>
                <FormLabel>IFSC Code</FormLabel>

                <Input
                  value={form.IFSCcode}
                  onChange={(e) => handleChange("IFSCcode", e.target.value)}
                />
              </FormControl>
            </SimpleGrid>
          </Stack>
        </Box>

        {/* ====================================== */}
        {/* SERVICES */}
        {/* ====================================== */}

        <Box borderWidth="1px" borderRadius="lg" p={5}>
          <Stack spacing={4}>
            <Heading size="md">Services</Heading>

            <FormControl>
              <FormLabel>Select Services</FormLabel>

              <CheckboxGroup
                value={form.services}
                onChange={(val) =>
                  setForm((prev) => ({
                    ...prev,
                    services: val as string[],
                  }))
                }
              >
                <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={3}>
                  {services?.map((service) => (
                    <Checkbox key={service.id} value={service.id}>
                      {service.name}
                    </Checkbox>
                  ))}
                </SimpleGrid>
              </CheckboxGroup>
            </FormControl>
          </Stack>
        </Box>

        {/* ====================================== */}
        {/* SCHEDULES */}
        {/* ====================================== */}

        <Box borderWidth="1px" borderRadius="lg" p={5}>
          <Stack spacing={6}>
            <Heading size="md">Clinic Schedules</Heading>

            {form.schedules.map((schedule, dayIndex) => (
              <Box
                key={schedule.dayOfWeek}
                borderWidth="1px"
                borderRadius="md"
                p={4}
              >
                <Stack spacing={4}>
                  <Box>
                    <Text fontWeight="bold" fontSize="lg">
                      {schedule.dayOfWeek}
                    </Text>

                    <Divider mt={2} />
                  </Box>

                  {/* EMPTY */}

                  {schedule.shifts.length === 0 && (
                    <Text color="gray.500">No shifts added</Text>
                  )}

                  {/* SHIFTS */}

                  {schedule.shifts.map((shift, shiftIndex) => (
                    <SimpleGrid
                      key={shiftIndex}
                      columns={{
                        base: 1,
                        md: 5,
                      }}
                      spacing={3}
                    >
                      <Input
                        placeholder="Shift Name"
                        value={shift.shiftName}
                        onChange={(e) =>
                          updateShift(
                            dayIndex,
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
                            dayIndex,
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
                            dayIndex,
                            shiftIndex,
                            "endTime",
                            e.target.value,
                          )
                        }
                      />

                      <Input
                        type="number"
                        placeholder="Duration"
                        value={shift.slotDuration}
                        onChange={(e) =>
                          updateShift(
                            dayIndex,
                            shiftIndex,
                            "slotDuration",
                            Number(e.target.value),
                          )
                        }
                      />

                      <IconButton
                        aria-label="Delete Shift"
                        icon={<DeleteIcon />}
                        colorScheme="red"
                        onClick={() => removeShift(dayIndex, shiftIndex)}
                      />
                    </SimpleGrid>
                  ))}

                  {/* ADD SHIFT */}

                  <Button
                    size="sm"
                    leftIcon={<AddIcon />}
                    onClick={() => addShift(dayIndex)}
                    alignSelf="flex-start"
                  >
                    Add Shift
                  </Button>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* ====================================== */}
        {/* SUBMIT */}
        {/* ====================================== */}

        <Button colorScheme="blue" size="lg" onClick={handleSubmit}>
          Create Clinic
        </Button>
      </Stack>
    </Box>
  );
}
