"use client";

import { VStack, Box, Text } from "@chakra-ui/react";
import NextLink from "next/link";

const links = [
  "Dashboard",
  "appointments",
  "Appointments History",
  "Lab Work",
  "Calendar",
  "Subscription",
  "Add Doctors",
  "Assistant",
  "Medicine List",
];

export default function Sidebar() {
  return (
    <Box bg="white" w="250px" minH="100vh" shadow="md" p={4}>
      <VStack align="stretch" spacing={4}>
        {links.map((link) => (
          <Text
            as={NextLink}
            href={`/dashboard/${link.toLowerCase().replace(/ /g, "-")}`}
            key={link}
            color="app.primary"
            fontWeight="semibold"
          >
            {link}
          </Text>
        ))}
      </VStack>
    </Box>
  );
}
