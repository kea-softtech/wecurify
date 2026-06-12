"use client";

import {
  Button,
  HStack,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
  Box,
} from "@chakra-ui/react";

interface BookingConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  slotTime: string;
  clinicName: string;
  loading?: boolean;
}

export default function BookingConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  slotTime,
  clinicName,
  loading = false,
}: BookingConfirmationModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      isCentered
      size="md"
    >
      <ModalOverlay bg="blackAlpha.500" />

      <ModalContent borderRadius="xl">
        <ModalHeader fontSize="2xl">
          Confirm Appointment
        </ModalHeader>

        <ModalBody>
          <Box
            bg="blue.50"
            borderRadius="md"
            p={4}
            border="1px solid"
            borderColor="blue.100"
          >
            <VStack align="start" spacing={2}>
              <Text fontWeight="600">
                You are about to book this slot:
              </Text>

              <Text>
                <strong>Clinic:</strong> {clinicName}
              </Text>

              <Text>
                <strong>Time:</strong> {slotTime}
              </Text>
            </VStack>
          </Box>
        </ModalBody>

        <ModalFooter>
          <HStack spacing={3}>
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button
              colorScheme="blue"
              onClick={onConfirm}
              isLoading={loading}
              loadingText="Booking..."
            >
              Confirm Booking
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}