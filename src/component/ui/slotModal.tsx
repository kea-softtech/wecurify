"use client";

import {
  Badge,
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

interface Slot {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

interface Shift {
  id: string;
  shiftName: string;
  startTime: string;
  endTime: string;
  slots: Slot[];
}

interface Schedule {
  id: string;
  dayOfWeek: string;
  shifts: Shift[];
}

export interface ClinicData {
  id: string;
  clinicName: string;
  schedules: Schedule[];
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  clinic: ClinicData | null;
}

export default function ClinicScheduleDrawer({
  isOpen,
  onClose,
  clinic,
}: Props) {
  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Drawer isOpen={isOpen} placement="right" size="md" onClose={onClose}>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerHeader borderBottomWidth="1px">
          <Box>
            <Heading size="md">{clinic?.clinicName}</Heading>

            <Text fontSize="sm" color="gray.500">
              Weekly Schedule
            </Text>
          </Box>
        </DrawerHeader>

        <DrawerBody p={0}>
          <Stack spacing={0}>
            {clinic?.schedules?.map((schedule) => (
              <Box key={schedule.id} borderBottomWidth="1px">
                <Box bg="gray.50" px={5} py={3}>
                  <Text fontWeight="bold" fontSize="md">
                    {schedule.dayOfWeek}
                  </Text>
                </Box>

                <Stack spacing={4} p={4}>
                  {schedule.shifts.map((shift) => (
                    <Box
                      key={shift.id}
                      borderWidth="1px"
                      borderRadius="lg"
                      overflow="hidden"
                    >
                      <Flex
                        bg="blue.50"
                        px={4}
                        py={3}
                        justify="space-between"
                        align="center"
                      >
                        <Box>
                          <Text fontWeight="bold">{shift.shiftName}</Text>

                          <Text fontSize="sm" color="gray.600">
                            {shift.startTime} - {shift.endTime}
                          </Text>
                        </Box>

                        <Badge colorScheme="blue">
                          {shift.slots.length} Slots
                        </Badge>
                      </Flex>

                      <Box p={4}>
                        {shift.slots.length === 0 ? (
                          <Text color="gray.500">No Slots</Text>
                        ) : (
                          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                            {shift.slots.map((slot) => (
                              <Box
                                key={slot.id}
                                borderWidth="1px"
                                borderRadius="lg"
                                p={4}
                                bg={slot.isBooked ? "red.50" : "green.50"}
                                transition="0.2s"
                                _hover={{
                                  transform: "translateY(-2px)",
                                  shadow: "md",
                                }}
                              >
                                <Text fontWeight="bold" fontSize="md">
                                  {formatTime(slot.startTime)} -
                                  {formatTime(slot.endTime)}
                                </Text>

                                <Badge
                                  mt={2}
                                  colorScheme={slot.isBooked ? "red" : "green"}
                                >
                                  {slot.isBooked ? "Booked" : "Available"}
                                </Badge>

                                <Button
                                  mt={3}
                                  size="sm"
                                  width="full"
                                  colorScheme={slot.isBooked ? "gray" : "blue"}
                                  isDisabled={slot.isBooked}
                                >
                                  {slot.isBooked ? "Unavailable" : "Book Slot"}
                                </Button>
                              </Box>
                            ))}
                          </SimpleGrid>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            ))}
          </Stack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
