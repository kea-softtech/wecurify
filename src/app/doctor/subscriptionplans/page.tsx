"use client";

import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  List,
  ListIcon,
  ListItem,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
} from "@chakra-ui/react";

import { CheckCircleIcon } from "@chakra-ui/icons";
import { FaRupeeSign } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { getSubscriptions } from "../../api/subscriptionapi";

export default function Subscription() {
  const router = useRouter();
  const params = useParams();

  const doctorId = params?.doctorId;

  const { isOpen, onOpen, onClose } = useDisclosure();

  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const [subscriptions, setSubscriptions] = useState<any[]>([]);

  useEffect(() => {
    const getSubscriptionPlans = async () => {
      try {
        const response = await getSubscriptions();
        console.log("45---------", response);

        const data = response.data || response;

        const activePlans = data.filter((item: any) => item.status === true);

        setSubscriptions(activePlans);
      } catch (error) {
        console.log("Subscription Error:", error);
      }
    };
    getSubscriptionPlans();
  }, []);

  const handleShow = (plan: any) => {
    setSelectedPlan(plan);
    onOpen();
  };

  const confirmSubscription = async () => {
    const bodyData = {
      doctorId,
      date: new Date(),
      expiryDate: new Date(),
      plan: selectedPlan?.name,
      duration: selectedPlan?.frequency,
      status: "Running",
      features: selectedPlan?.features,
      amount: selectedPlan?.amount,
    };

    console.log(bodyData);

    // SUBSCRIPTION API CALL HERE

    router.push(`/profile/${doctorId}/edit`);
  };

  return (
    <Box bg="gray.50" minH="100vh" py={16}>
      <Container maxW="7xl">
        <Box textAlign="center" mb={12}>
          <Heading size="2xl" mb={4}>
            Ready to get Started?
          </Heading>

          <Text color="gray.600" fontSize="lg">
            Choose the best subscription plan
          </Text>
        </Box>

        {subscriptions.length > 0 ? (
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2,1fr)",
              lg: "repeat(3,1fr)",
            }}
            gap={8}
          >
            {subscriptions.map((item) => (
              <Box
                key={item._id}
                bg="white"
                borderRadius="2xl"
                p={8}
                boxShadow="lg"
                transition="0.3s"
                _hover={{
                  transform: "translateY(-5px)",
                  boxShadow: "2xl",
                }}
              >
                <Flex direction="column" h="100%">
                  <Heading size="lg" mb={4}>
                    {item.name}
                  </Heading>

                  <Flex align="center" mb={6}>
                    <FaRupeeSign />
                    <Text fontSize="3xl" fontWeight="bold" ml={2}>
                      {item.amount}
                    </Text>
                  </Flex>

                  {/* <List spacing={4} mb={8}>
                    {item.features?.map((feature: string, index: number) => (
                      <ListItem key={index}>
                        <ListIcon as={CheckCircleIcon} color="green.500" />
                        {feature}
                      </ListItem>
                    ))}
                  </List> */}

                  {/* Button pinned at bottom */}
                  <Button
                    colorScheme="blue"
                    w="full"
                    size="lg"
                    borderRadius="xl"
                    mt="auto"
                    onClick={() => handleShow(item)}
                  >
                    Get Started
                  </Button>
                </Flex>
              </Box>
            ))}
          </Grid>
        ) : (
          <Text textAlign="center" fontSize="xl">
            No Subscription Plans Found
          </Text>
        )}
      </Container>

      {/* MODAL */}

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />

        <ModalContent borderRadius="2xl">
          <ModalHeader>Are you sure?</ModalHeader>

          <ModalBody>
            <Box bg="blue.50" color="blue.700" p={4} borderRadius="lg">
              You want to get this subscription.
            </Box>
          </ModalBody>

          <ModalFooter gap={3}>
            <Button colorScheme="blue" onClick={confirmSubscription}>
              Yes
            </Button>

            <Button variant="outline" onClick={onClose}>
              No
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
