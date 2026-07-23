"use client";

import { useHeader } from "@/src/component/ui/headercontext";
import { EmailIcon, PhoneIcon } from "@chakra-ui/icons";
import { Box, Button, Flex, Icon, SimpleGrid, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import {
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
      console.log(data.data);
      setAssistants(data.data);
    };

    fetchAssistants();
  }, [doctorId]);

  return (
    // <Box p={6}>
    //   <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={5}>
    //     {assistants.map((assistant) => (
    //       <Box
    //         key={assistant.id}
    //         border="1px solid"
    //         borderColor="gray.200"
    //         borderRadius="md"
    //         p={5}
    //       >
    //         <Text fontWeight="bold">{assistant.username}</Text>
    //         <Text mt={2}>{assistant.email}</Text>
    //         <Text mt={2}>{assistant.mobile}</Text>

    //         <Flex justify="flex-end" gap={3} mt={5}>
    //           <Button backgroundColor="app.primary" color="app.color">
    //             Edit
    //           </Button>
    //           <Button variant="outline">Delete</Button>
    //         </Flex>
    //       </Box>
    //     ))}
    //   </SimpleGrid>
    // </Box>
    <Box p={6}>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {assistants.map((assistant) => (
          <Box
            key={assistant.id}
            bg="white"
            border="1px solid"
            borderColor="gray.200"
            borderRadius="lg"
            overflow="hidden"
            boxShadow="sm"
            _hover={{
              boxShadow: "md",
              transform: "translateY(-2px)",
            }}
            transition="all .2s"
          >
            {/* Card Body */}
            <Box p={5}>
              <Flex align="center" mb={3}>
                <Icon as={FaUser} color="app.primary" mr={2} />
                <Text fontWeight="bold" fontSize="lg">
                  {assistant.username}
                </Text>
              </Flex>

              <Flex align="center" mb={2}>
                <EmailIcon color="app.primary" mr={2} />
                <Text color="gray.600">{assistant.email || "N/A"}</Text>
              </Flex>

              <Flex align="center">
                <PhoneIcon color="app.primary" mr={2} />
                <Text color="gray.600">{assistant.mobile}</Text>
              </Flex>
            </Box>

            {/* Footer */}
            <Flex
              justify="flex-end"
              gap={3}
              px={5}
              py={4}
              borderTop="1px solid"
              borderColor="gray.100"
            >
              <Button
                size="sm"
                bg="app.primary"
                color="white"
                _hover={{ opacity: 0.9 }}
              >
                Edit
              </Button>

              <Button
                size="sm"
                variant="outline"
                color="app.primary"
                borderColor="app.primary"
                _hover={{ opacity: 0.9 }}
              >
                Delete
              </Button>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
