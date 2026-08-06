"use client";
import {
  Divider,
  Grid,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import type { LaboratoryWorkList } from "../interfaces/wecurify";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: LaboratoryWorkList | null;
}

export default function LabDetailsModal({ isOpen, onClose, data }: Props) {
  if (!data) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />

      <ModalContent>
        <ModalHeader>View Details</ModalHeader>
        <ModalCloseButton />
        <Divider />
        <ModalBody pb={6}>
          <Grid templateColumns="140px 1fr" rowGap={4} columnGap={8}>
            <Text fontWeight="600">Work Name</Text>
            <Text>{data.workName}</Text>

            <Text fontWeight="600">Lab Name</Text>
            <Text>{data.lab?.labName}</Text>

            <Text fontWeight="600">Lab Contact</Text>
            <Text>{data.lab?.labContact}</Text>

            <Text fontWeight="600">Patient Name</Text>
            <Text>{data.patient?.fullName}</Text>

            <Text fontWeight="600">Clinic Name</Text>
            <Text>{data.clinic?.clinicName}</Text>

            <Text fontWeight="600">Tooth Number</Text>
            <Text>{data.toothNumber.join(", ")}</Text>

            <Text fontWeight="600">Given Date</Text>
            <Text>
              {data.givenDate
                ? new Date(data.givenDate).toLocaleDateString()
                : "-"}
            </Text>

            <Text fontWeight="600">Receive Date</Text>
            <Text>
              {data.receivedDate
                ? new Date(data.receivedDate).toLocaleDateString()
                : "-"}
            </Text>

            <Text fontWeight="600">Price</Text>
            <Text>{data.price}</Text>
          </Grid>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
