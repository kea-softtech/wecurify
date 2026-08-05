"use client";

import { useHeader } from "@/src/component/ui/headercontext";
import { EmailIcon, PhoneIcon } from "@chakra-ui/icons";
import { Box, Button, Flex, Icon, SimpleGrid, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import {
  deleteAssistant,
  getAssistantsByDoctorId,
  type CreateAssistant,
} from "../../app/api/assistantapi";

interface AssistantListProps {
  doctorId: string;
}

export default function AssistantList({ doctorId }: AssistantListProps) {
  const { setHeader } = useHeader();
  const [assistants, setAssistants] = useState<CreateAssistant[]>([]);
  const router = useRouter();
  useEffect(() => {
    setHeader({
      title: "Assistant",
      actions: [
        {
          label: "Add Assistant",
          onClick: () => {
            router.push(`/doctor/${doctorId}/assistant/add`);
          },
        },
      ],
    });
  }, []);

  useEffect(() => {
    const fetchAssistants = async () => {
      const data = await getAssistantsByDoctorId(doctorId);
      setAssistants(data.data);
    };

    fetchAssistants();
  }, [doctorId]);
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this assistant?",
    );

    if (!confirmDelete) return;

    try {
      await deleteAssistant(id);

      setAssistants((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box p={6}>
      {assistants.length === 0 ? (
        <Flex justify="center" align="center" h="300px">
          <Text fontSize="lg" color="gray.500" fontWeight="medium">
            No assistants available.
          </Text>
        </Flex>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {assistants.map((assistant) => (
            <Box
              key={assistant.id}
              bg="white"
              borderRadius="xl"
              overflow="hidden"
              border="1px solid"
              borderColor="gray.200"
              boxShadow="sm"
              transition=".25s"
              _hover={{
                boxShadow: "xl",
                transform: "translateY(-4px)",
              }}
            >
              <Box p={6}>
                <Flex align="center" mb={5}>
                  <Flex
                    w="50px"
                    h="50px"
                    borderRadius="full"
                    bg="blue.50"
                    align="center"
                    justify="center"
                    mr={4}
                  >
                    <Icon as={FaUser} color="app.primary" boxSize={5} />
                  </Flex>

                  <Box>
                    <Text fontWeight="700" fontSize="lg">
                      {assistant.username}
                    </Text>

                    <Text fontSize="sm" color="gray.500">
                      Assistant
                    </Text>
                  </Box>
                </Flex>

                <Flex align="center" mb={3}>
                  <EmailIcon color="gray.500" mr={3} />
                  <Text fontSize="sm" color="gray.600">
                    {assistant.email || "No Email"}
                  </Text>
                </Flex>

                <Flex align="center">
                  <PhoneIcon color="gray.500" mr={3} />
                  <Text fontSize="sm" color="gray.600">
                    {assistant.mobile}
                  </Text>
                </Flex>
              </Box>

              <Flex
                justify="space-between"
                align="center"
                px={6}
                py={4}
                bg="gray.50"
                borderTop="1px solid"
                borderColor="gray.100"
              >
                <Text fontSize="xs" color="gray.500">
                  Assistant Account
                </Text>

                <Flex gap={2}>
                  <Button
                    size="sm"
                    bg="app.primary"
                    color="white"
                    _hover={{
                      bg: "#1E40AF",
                    }}
                    onClick={() =>
                      router.push(
                        `/doctor/${doctorId}/assistant/edit/${assistant.id}`,
                      )
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    colorScheme="red"
                    variant="outline"
                    onClick={() => handleDelete(assistant.id!)}
                  >
                    Delete
                  </Button>
                </Flex>
              </Flex>
            </Box>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}
