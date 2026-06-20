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

export default function ConsultationCard() {
  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="lg"
      p={4}
      maxW="380px"
      boxShadow="sm"
    >
      <VStack align="stretch" spacing={4}>
        {/* Patient Info */}
        <VStack align="start" spacing={3}>
          <HStack>
            <Icon as={FiUser} color="blue.600" />
            <Text fontWeight="bold" color="blue.700">
              Renuka Kurhade
            </Text>
          </HStack>

          <HStack>
            <Icon as={FiPhone} color="blue.600" />
            <Text color="gray.700">9999999999</Text>
          </HStack>

          <HStack>
            <Icon as={FiHome} color="blue.600" />
            <Text color="gray.700">OM Clinic</Text>
          </HStack>

          <HStack>
            <Icon as={FiCalendar} color="blue.600" />
            <Text color="gray.700" fontWeight="medium">
              22 Jun 2026 • 1:00 PM
            </Text>
          </HStack>

          <HStack>
            <Icon as={FiClock} color="blue.600" />
            <Text color="gray.700">30 Minutes</Text>
          </HStack>
        </VStack>

        <Divider />

        {/* Actions */}
        <Flex justify="flex-end" gap={3}>
          <Button colorScheme="blue" size="sm" px={6}>
            Start Consultation
          </Button>

          <Button variant="outline" colorScheme="blue" size="sm" px={6}>
            Cancel
          </Button>
        </Flex>
      </VStack>
    </Box>
  );
}
