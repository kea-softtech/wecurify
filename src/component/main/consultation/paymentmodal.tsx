"use client";

import { insertCashPayment, verifyPayment } from "@/src/app/api/paymentapi";
import usePayment from "@/src/hooks/usePayment";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  Box,
  Flex,
  Text,
  Input,
  Divider,
  VStack,
  HStack,
  useToast,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  consultationFee: number;
  paidAmount?: number;
  onCashPayment: (amount: number, extraFee: number) => void;
  appointmentId: string;
  consultationId: string;
}

export default function PaymentModal({
  isOpen,
  onClose,
  consultationFee,
  paidAmount = 0,
  onCashPayment,
  appointmentId,
  consultationId,
}: PaymentModalProps) {
  const [extraFee, setExtraFee] = useState(0);
  const [payAmount, setPayAmount] = useState(consultationFee);
  const totalAmount = Number(consultationFee) + Number(extraFee);

  const pendingAmount = Math.max(
    totalAmount - (Number(paidAmount) + Number(payAmount)),
    0,
  );
  const { onlinePayment, loading } = usePayment();

  const toast = useToast();

  const handleCashPayment = async () => {
    try {
      console.log({
        paymentMethod: "CASH",
        appointmentId,
        consultationId,
        paidAmount: payAmount,
        extraFee,
        totalAmount,
      });
      await verifyPayment({
        paymentMethod: "CASH",
        appointmentId,
        consultationId,
        paidAmount: payAmount,
        extraFee,
        totalAmount,
      });

      toast({
        title: "Cash Payment Successful",
        status: "success",
        position: "top-right",
      });

      onClose();
    } catch (error) {
      console.error(error);

      toast({
        title: "Cash Payment Failed",
        status: "error",
        position: "top-right",
      });
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
      <ModalOverlay bg="blackAlpha.500" />

      <ModalContent borderRadius="lg">
        <ModalHeader fontSize="2xl" fontWeight="bold">
          Payment
        </ModalHeader>

        <ModalCloseButton />

        <ModalBody>
          <VStack spacing={5} align="stretch">
            <Box>
              <Flex justify="space-between">
                <Text>Consultation Fees</Text>
                <Text fontWeight="600">₹ {consultationFee}</Text>
              </Flex>

              <Divider my={4} />

              <Flex justify="space-between" mb={3}>
                <Text>Total Amount</Text>
                <Text fontWeight="600">₹ {totalAmount}</Text>
              </Flex>

              <Flex justify="space-between" mb={3}>
                <Text>Paid Amount</Text>
                <Text fontWeight="600">₹ {paidAmount}</Text>
              </Flex>

              <Flex justify="space-between">
                <Text>Pending Amount</Text>
                <Text fontWeight="600">
                  ₹ {Math.max(totalAmount - paidAmount, 0)}
                </Text>
              </Flex>
            </Box>

            <Divider />

            <HStack align="center">
              <Text minW="110px">Extra Fees</Text>

              <Input
                w="140px"
                type="number"
                value={extraFee}
                onChange={(e) => setExtraFee(Number(e.target.value) || 0)}
              />
            </HStack>

            <HStack align="center">
              <Text minW="110px">Pay Amount</Text>

              <Input
                w="140px"
                type="number"
                value={payAmount}
                onChange={(e) => setPayAmount(Number(e.target.value) || 0)}
              />
            </HStack>

            <Flex justify="space-between">
              <Text>Pending Amount</Text>

              <Text fontWeight="bold">₹ {pendingAmount}</Text>
            </Flex>
          </VStack>
        </ModalBody>

        <ModalFooter justifyContent="flex-start" gap={4}>
          <Button colorScheme="blue" px={10} onClick={handleCashPayment}>
            Cash Payment
          </Button>

          <Button
            variant="outline"
            colorScheme="blue"
            px={10}
            onClick={() =>
              onlinePayment({
                appointmentId,
                consultationId,
                paidAmount: payAmount,
                extraFee,
                totalAmount,
                onSuccess: () => {
                  onClose();
                },
              })
            }
          >
            Online Payment
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
