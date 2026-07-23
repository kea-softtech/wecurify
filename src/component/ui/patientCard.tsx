"use client";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Patient } from "../interfaces/wecurify";

interface PatientCardProps {
  patient: Patient;
  onBook: () => void;
}

export default function PatientCard({ patient, onBook }: PatientCardProps) {
  return (
    <Box
      bg="white"
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="xl"
      p={5}
      transition="all 0.2s"
      _hover={{
        shadow: "lg",
        borderColor: "blue.300",
      }}
    >
      <Flex justify="space-between" align="center" gap={6}>
        <HStack spacing={4} align="start">
          <Avatar size="lg" name={patient.fullName || ""} />

          <Stack spacing={1}>
            <Text fontSize="lg" fontWeight="700" color="gray.800">
              {patient.fullName}
            </Text>

            <Text fontSize="sm" color="gray.500">
              {patient.mobile}
            </Text>

            <HStack>
              <Badge
                colorScheme={
                  patient.gender?.toLowerCase() === "male" ? "blue" : "pink"
                }
                borderRadius="full"
                px={3}
                py={1}
              >
                {patient.gender || "N/A"}
              </Badge>

              {patient.age && (
                <Badge colorScheme="green" borderRadius="full" px={3} py={1}>
                  {patient.age} Years
                </Badge>
              )}
            </HStack>
          </Stack>
        </HStack>

        <Button colorScheme="blue" size="md" borderRadius="lg" onClick={onBook}>
          Book Appointment
        </Button>
      </Flex>
    </Box>
  );
}
