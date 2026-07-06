"use client";
import {
  Box,
  Button,
  Divider,
  Flex,
  HStack,
  Icon,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiUser, FiPhone, FiHome, FiCalendar, FiClock } from "react-icons/fi";
import { formatDate, formatTime } from "../constants/wecurify";
import { FaUserDoctor } from "react-icons/fa6";

interface ConsultationProps {
  name: string;
  mobile: string;
  clinicName: string;
  appointmentDate: string;
  doctorName: string;
  startTime: string;
  status?: string;
  followupstartTime?: string;
  followupDate?: string;
  OnStart?: () => void;
  OnResume?: () => void;
}
export default function ConsultationCard({
  appointmentDate,
  clinicName,
  doctorName,
  mobile,
  name,
  startTime,
  status,
  followupstartTime,
  followupDate,
  OnStart,
  OnResume,
}: ConsultationProps) {
  return (
    <Box
      bg="white"
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      shadow="sm"
      _hover={{
        shadow: "md",
      }}
    >
      <VStack align="stretch" spacing={4} p={4}>
        <HStack>
          <Icon as={FiUser} color="blue.500" boxSize={5} />
          <Text fontWeight="bold" fontSize="lg">
            {name}
          </Text>
        </HStack>

        <HStack>
          <Icon as={FiPhone} color="blue.500" />
          <Text color="gray.600">{mobile}</Text>
        </HStack>

        <HStack align="start">
          <Icon as={FiHome} color="blue.500" mt={1} />
          <Text color="gray.600">{clinicName}</Text>
        </HStack>

        <HStack>
          <Icon as={FiCalendar} color="blue.500" />
          <Text color="gray.600">{formatDate(appointmentDate)}</Text>
        </HStack>

        <HStack>
          <Icon as={FiClock} color="blue.500" />
          <Text color="gray.600">{formatTime(startTime)}</Text>
        </HStack>

        <HStack>
          <Icon as={FaUserDoctor} color="blue.500" />
          <Text color="gray.600">{doctorName}</Text>
        </HStack>

        {(followupDate || followupstartTime) && (
          <Text fontWeight="semibold">
            Next Follow-up:
            <Text as="span" ml={2} color="gray.600">
              {followupDate ? formatDate(followupDate) : ""}
              {followupDate && followupstartTime ? ", " : ""}
              {followupstartTime ? formatTime(followupstartTime) : ""}
            </Text>
          </Text>
        )}
      </VStack>

      <Divider />

      <Flex p={4} gap={3}>
        {status !== "ONGOING" && (
          <Button flex={1} colorScheme="blue" variant="outline">
            Preview Report
          </Button>
        )}

        <Button
          flex={status === "ONGOING" ? 2 : 1}
          colorScheme="blue"
          onClick={status === "ONGOING" ? OnStart : OnResume}
        >
          {status === "ONGOING" ? "Start Consultation" : "Resume Consultation"}
        </Button>
      </Flex>
    </Box>
  );
}
