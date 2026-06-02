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
  VStack,
} from "@chakra-ui/react";

import { AddIcon, DeleteIcon, EditIcon } from "@chakra-ui/icons";

interface ClinicScheduleProps {
  clinic: any;
}

export default function ClinicSchedule({ clinic }: ClinicScheduleProps) {
  return (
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

        <Button leftIcon={<AddIcon />} colorScheme="green">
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
              >
                Add Shift
              </Button>

              <VStack spacing={5} align="stretch">
                {schedule.shifts.map((shift: any) => (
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
                        <Text fontWeight="bold">Shift {shift.shiftName}</Text>

                        <Switch
                          colorScheme="green"
                          isChecked={shift.isActive}
                        />
                      </HStack>

                      <HStack>
                        <IconButton
                          aria-label="edit"
                          icon={<EditIcon />}
                          size="sm"
                        />

                        <IconButton
                          aria-label="delete"
                          icon={<DeleteIcon />}
                          size="sm"
                          colorScheme="red"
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
                        {shift.slots.map((slot: any, idx: number) => (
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
                            {new Date(slot.startTime).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}

                            {" - "}

                            {new Date(slot.endTime).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </Box>
                        ))}
                      </Flex>
                    </Box>

                    <Divider my={5} />

                    <Flex justify="flex-end">
                      <Button size="sm" colorScheme="blue">
                        Update Shift
                      </Button>
                    </Flex>
                  </Box>
                ))}
              </VStack>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Box>
  );
}
