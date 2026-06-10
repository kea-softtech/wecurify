"use client";
import MainNav from "@/src/component/ui/mainNav";
import Sidebar from "@/src/component/ui/sidebar";
import {
  Box,
  Flex,
  Heading,
  Button,
  Select,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";

export default function LabWork() {
  const params = useParams();
  const doctorId = params?.id as string;
  const router = useRouter();

  return (
    <Flex minH="100vh" direction="column">
      <MainNav
        title="Lab Work"
        rightContent={
          <Flex gap={3}>
            <Button
              colorScheme="app.primary"
              size="sm"
              border="1px solid white"
              borderRadius="md"
              px={6}
              fontWeight="semibold"
              _hover={{ bg: "blue.600" }}
              //   onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
            >
              Add Lab
            </Button>
            <Button
              colorScheme="app.primary"
              size="sm"
              border="1px solid white"
              borderRadius="md"
              px={6}
              fontWeight="semibold"
              _hover={{ bg: "blue.600" }}
              //   onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
            >
              Add work
            </Button>
          </Flex>
        }
      />

      <Flex flex="1">
        {/* //
        <Sidebar doctorId={doctorId} /> */}
        <Box flex="1" p={6}>
          <Button
            colorScheme="app.primary"
            size="sm"
            border="1px solid white"
            borderRadius="md"
            px={6}
            fontWeight="semibold"
            _hover={{ bg: "blue.600" }}
            //   onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
          >
            Add Lab Work
          </Button>
          Lab work not available
        </Box>
      </Flex>
    </Flex>
  );
}
