"use client";

import AddLabModal from "@/src/component/ui/addlabmodal";
import AddLabWorkModal from "@/src/component/ui/addlabwork";
import AddWorkModal from "@/src/component/ui/addwork";

import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  useDisclosure,
} from "@chakra-ui/react";

export default function LabWorkPage() {
  const {
    isOpen: isWorkOpen,
    onOpen: onWorkOpen,
    onClose: onWorkClose,
  } = useDisclosure();
  const {
    isOpen: isLabOpen,
    onOpen: onLabOpen,
    onClose: onLabClose,
  } = useDisclosure();
  const {
    isOpen: isLabWorkOpen,
    onOpen: onLabWorkOpen,
    onClose: onLabWorkClose,
  } = useDisclosure();

  return (
    <>
      <Box bg="gray.50" minH="100vh" p={8}>
        <Flex justify="space-between" align="center" mb={6}>
          <Flex gap={3}>
            <Button variant="outline" colorScheme="blue" onClick={onLabOpen}>
              Add Lab
            </Button>

            <Button variant="outline" colorScheme="blue" onClick={onWorkOpen}>
              Add Work
            </Button>
          </Flex>
        </Flex>

        <Box
          bg="white"
          borderRadius="10px"
          border="1px solid"
          borderColor="gray.200"
          minH="500px"
          p={6}
          boxShadow="sm"
        >
          <Flex justify="flex-end">
            <Button colorScheme="blue" onClick={onLabWorkOpen}>
              Add Lab Work
            </Button>
          </Flex>

          <Flex h="400px" align="center" justify="center">
            <Text fontSize="2xl" fontWeight="600" color="gray.500">
              Add your work here
            </Text>
          </Flex>
        </Box>
      </Box>
      <AddWorkModal isOpen={isWorkOpen} onClose={onWorkClose} />
      <AddLabModal isOpen={isLabOpen} onClose={onLabClose} />
      <AddLabWorkModal isOpen={isLabWorkOpen} onClose={onLabWorkClose} />
    </>
  );
}
