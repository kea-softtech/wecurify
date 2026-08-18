"use client";
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  HStack,
  Icon,
  IconButton,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";

import { FiCalendar, FiClock, FiHome, FiPhone, FiUser } from "react-icons/fi";

import { FaTrashCan, FaUserDoctor } from "react-icons/fa6";

import {
  formatDate,
  formatTime,
  type FollowUpIB,
} from "../interfaces/wecurify";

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
  followup?: FollowUpIB[];
  OnStart?: () => void;
  OnResume?: () => void;
  OnDelete?: () => void;
}

export default function ConsultationCard({
  appointmentDate,
  clinicName,
  doctorName,
  mobile,
  name,
  startTime,
  status,
  followup,
  followupstartTime,
  followupDate,
  OnStart,
  OnResume,
  OnDelete,
}: ConsultationProps) {
  const nextFollowUp = followup?.[0];

  const { isOpen, onOpen, onClose } = useDisclosure();

  const followupStartTime = nextFollowUp?.slots?.startTime;

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="lg"
      overflow="hidden"
      w="100%"
      display="flex"
      flexDirection="column"
      boxShadow="sm"
    >
      <Box px={4} py={3} borderBottom="1px solid" borderColor="gray.100">
        <Flex align="center" justify="space-between" gap={3}>
          <HStack spacing={3} minW={0}>
            <Flex
              w="40px"
              h="40px"
              flexShrink={0}
              align="center"
              justify="center"
              borderRadius="full"
              bg="blue.50"
            >
              <Icon as={FiUser} color="blue.500" boxSize={5} />
            </Flex>

            <Box minW={0}>
              <Text
                fontSize="md"
                fontWeight="700"
                color="gray.800"
                noOfLines={1}
              >
                {name}
              </Text>

              <Text fontSize="xs" color="gray.500" mt="1px">
                Patient
              </Text>
            </Box>
          </HStack>

          {status && (
            <Badge
              flexShrink={0}
              px={2.5}
              py={1}
              borderRadius="full"
              fontSize="10px"
              fontWeight="600"
              textTransform="none"
              colorScheme={
                status === "DUEPAYMENT"
                  ? "orange"
                  : status === "CANCELLED"
                    ? "red"
                    : status === "COMPLETED"
                      ? "green"
                      : "blue"
              }
            >
              {status === "IN_PROGRESS"
                ? "In Progress"
                : status === "DUEPAYMENT"
                  ? "Due Payment"
                  : status === "CANCELLED"
                    ? "Cancelled"
                    : status === "COMPLETED"
                      ? "Completed"
                      : status}
            </Badge>
          )}
        </Flex>
      </Box>

      <VStack align="stretch" spacing={0} px={3} flex="1">
        <Flex align="center" minH="30px">
          <Flex w="30px" flexShrink={0} align="center">
            <Icon as={FiPhone} color="blue.500" boxSize={4} />
          </Flex>

          <Text fontSize="sm" color="gray.600">
            {mobile}
          </Text>
        </Flex>

        <Flex align="flex-start" minH="30px">
          <Flex w="30px" flexShrink={0} align="center" pt="2px">
            <Icon as={FiHome} color="blue.500" boxSize={4} />
          </Flex>

          <Text fontSize="sm" color="gray.600" lineHeight="1.4">
            {clinicName}
          </Text>
        </Flex>

        <Flex align="center" minH="30px">
          <Flex w="30px" flexShrink={0} align="center">
            <Icon as={FiCalendar} color="blue.500" boxSize={4} />
          </Flex>

          <Text fontSize="sm" color="gray.600">
            {formatDate(appointmentDate)}
          </Text>
        </Flex>

        <Flex align="center" minH="30px">
          <Flex w="30px" flexShrink={0} align="center">
            <Icon as={FiClock} color="blue.500" boxSize={4} />
          </Flex>

          <Text fontSize="sm" color="gray.600">
            {formatTime(startTime)}
          </Text>
        </Flex>

        <Flex align="center" minH="30px">
          <Flex w="30px" flexShrink={0} align="center">
            <Icon as={FaUserDoctor} color="blue.500" boxSize={4} />
          </Flex>

          <Text fontSize="sm" color="gray.600">
            {doctorName}
          </Text>
        </Flex>

        <Box
          mt={2}
          px={3}
          py={2.5}
          mb={3}
          bg="gray.50"
          borderRadius="md"
          border="1px solid"
          borderColor="gray.100"
        >
          <Flex align="flex-start" gap={2}>
            <Icon
              as={FiCalendar}
              color="blue.500"
              boxSize={4}
              mt="2px"
              flexShrink={0}
            />

            <Box>
              <Text fontSize="xs" fontWeight="700" color="gray.700">
                Next Follow-up
              </Text>

              <Text fontSize="sm" color="gray.600" mt="1">
                {followupDate || followupstartTime ? (
                  <>
                    {followupDate && formatDate(followupDate)}

                    {followupDate && followupstartTime && " · "}

                    {followupstartTime && formatTime(followupstartTime)}
                  </>
                ) : (
                  "Slot not assigned"
                )}
              </Text>
            </Box>
          </Flex>
        </Box>
      </VStack>

      <Divider />

      <Flex px={4} py={2} gap={2} align="center" bg="white">
        <Button
          // flex={1}
          size="sm"
          colorScheme="blue"
          variant="outline"
          borderRadius="md"
          fontWeight="600"
        >
          Preview Report
        </Button>

        {status === "DUEPAYMENT" ? (
          <Button
            size="sm"
            colorScheme="green"
            borderRadius="md"
            fontWeight="600"
            onClick={onOpen}
          >
            Pay Now
          </Button>
        ) : (
          <>
            <Button
              // flex={1}
              size="sm"
              bgColor="app.primary"
              color="app.color"
              // _hover={{ bgColor: "app.hoverColor" , color: "app.darkcolor" }}
              borderRadius="md"
              fontWeight="500"
              onClick={status === "ONGOING" ? OnStart : OnResume}
            >
              {status === "ONGOING" ? "Start Consultation" : "Resume"}
            </Button>

            <IconButton
              aria-label="Delete Consultation"
              icon={<FaTrashCan />}
              size="sm"
              variant="ghost"
              colorScheme="red"
              borderRadius="md"
              onClick={OnDelete}
            />
          </>
        )}
      </Flex>
    </Box>
  );
}
