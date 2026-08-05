import {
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
import { FiUser, FiPhone, FiHome, FiCalendar, FiClock } from "react-icons/fi";

import { FaTrashCan, FaUserDoctor } from "react-icons/fa6";
import {
  formatDate,
  formatTime,
  type FollowUpIB,
} from "../interfaces/wecurify";
import PaymentModal from "../main/consultation/paymentmodal";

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

  console.log("status:", JSON.stringify(status));
  const followupStartTime = nextFollowUp?.slots?.startTime;
  return (
    <>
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

          <HStack align="start">
            <Icon as={FiCalendar} color="blue.500" mt={1} />
            <Text fontWeight="semibold">
              Next Follow-up:
              <Text as="span" ml={2} color="gray.600">
                {followupDate || followupstartTime ? (
                  <>
                    {followupDate && formatDate(followupDate)}
                    {followupDate && followupstartTime && ", "}
                    {followupstartTime && formatTime(followupstartTime)}
                  </>
                ) : (
                  " Slot not assigned"
                )}
              </Text>
            </Text>
          </HStack>
        </VStack>

        <Divider />

        {/* <Flex p={4} gap={3}>
          <Button flex={1} colorScheme="blue" variant="outline">
            Preview Report
          </Button>

           <Button
            flex={status === "ONGOING" ? 2 : 1}
            colorScheme="blue"
            onClick={status === "ONGOING" ? OnStart : OnResume}
          >
            {status === "ONGOING" ? "Start Consultation" : "Resume"}
          </Button>

          <IconButton
            aria-label="Delete Consultation"
            icon={<FaTrashCan />}
            colorScheme="red"
            onClick={OnDelete}
          /> 
         
        </Flex> */}

        <Flex p={4} gap={3} align="center">
          <Button flex={1} colorScheme="blue" variant="outline">
            Preview Report
          </Button>

          {status === "DUEPAYMENT" ? (
            <Button colorScheme="green" onClick={onOpen}>
              Pay Now
            </Button>
          ) : (
            <>
              <Button
                colorScheme="blue"
                onClick={status === "ONGOING" ? OnStart : OnResume}
              >
                {status === "ONGOING" ? "Start Consultation" : "Resume"}
              </Button>

              <IconButton
                aria-label="Delete Consultation"
                icon={<FaTrashCan />}
                colorScheme="red"
                onClick={OnDelete}
              />
            </>
          )}
        </Flex>
      </Box>
      <PaymentModal
        isOpen={isOpen}
        onClose={onClose}
        consultationFee={100}
        paidAmount={0}
        onCashPayment={(amount, extraFee) => {
          console.log("Cash", amount, extraFee);
        }}
        onOnlinePayment={(amount, extraFee) => {
          console.log("Online", amount, extraFee);
        }}
      />
    </>
  );
}
