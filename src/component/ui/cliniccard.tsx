"use client";

import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  HStack,
  Image,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";

import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Clinic } from "../interfaces/wecurify";

interface ClinicCardProps {
  clinic: Clinic;
  onBook: (clinicId: string) => void;
}

export default function ClinicCard({ clinic, onBook }: ClinicCardProps) {
  const image =
    clinic.document?.[0]?.fileUrl || "/images/clinic-placeholder.png";

  const services = clinic.services.map((s) => s.service.name);

  const days = clinic.schedules.map((s) => s.dayOfWeek);

  // const totalShifts = clinic.schedule.reduce(
  //   (acc, slots) => acc + schedule.slots.length,
  //   0,
  // );

  const totalSlots = clinic.schedules.reduce(
    (acc, schedule) => acc + (schedule.slots?.length ?? 0),
    0,
  );

  return (
    <Card
      borderRadius="xl"
      shadow="sm"
      _hover={{
        shadow: "md",
        transform: "translateY(-2px)",
      }}
      transition="all .2s"
    >
      <CardBody>
        <HStack align="flex-start" spacing={5} justify="space-between">
          <HStack spacing={5} flex={1}>
            <Image
              src={image}
              alt={clinic.clinicName}
              boxSize="90px"
              borderRadius="lg"
              objectFit="cover"
            />

            <Stack spacing={3} flex={1}>
              <Box>
                <Text fontSize="xl" fontWeight="700">
                  {clinic.clinicName}
                </Text>

                <HStack color="gray.600" mt={1}>
                  <FaMapMarkerAlt />
                  <Text>{clinic.address}</Text>
                </HStack>
              </Box>

              <Wrap>
                {services.map((service) => (
                  <WrapItem key={service}>
                    <Badge colorScheme="blue" px={2} py={1} borderRadius="full">
                      {service}
                    </Badge>
                  </WrapItem>
                ))}
              </Wrap>

              <HStack spacing={6}>
                <HStack>
                  <FaCalendarAlt />
                  <Text fontSize="sm">{days.join(", ")}</Text>
                </HStack>

                <Text fontSize="sm" color="gray.600">
                  {totalSlots} Slots
                </Text>
              </HStack>
            </Stack>
          </HStack>

          <Button
            bgColor="app.primary"
            color="app.color"
            size="md"
            onClick={() => onBook(clinic.id)}
          >
            Select Slot
          </Button>
        </HStack>
      </CardBody>
    </Card>
  );
}
