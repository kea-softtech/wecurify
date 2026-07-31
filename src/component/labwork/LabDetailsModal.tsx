"use client";
import {
  Grid,
  GridItem,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: any | null;
}

export default function LabDetailsModal({ isOpen, onClose, data }: Props) {
  if (!data) return null;

  const DetailRow = ({
    label,
    value,
  }: {
    label: string;
    value: React.ReactNode;
  }) => (
    <>
      <GridItem fontWeight="bold">{label}</GridItem>
      <GridItem>{value || "-"}</GridItem>
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>View Details</ModalHeader>
        <ModalCloseButton />

        <ModalBody pb={6}>
          <Grid templateColumns="150px 1fr" gap={3}>
            <HStack justify="space-between">
              <Text fontWeight="600">Work Name</Text>
              <Text>{data.workName}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text fontWeight="600">Lab Name</Text>
              <Text>{data.lab?.labName}</Text>
            </HStack>

            {/* other fields */}
          </Grid>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
