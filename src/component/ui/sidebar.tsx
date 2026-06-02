"use client";

import { VStack, Box, Link } from "@chakra-ui/react";
import NextLink from "next/link";

const links = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Appointments", path: "/appointments" },
  { label: "Appointments History", path: "/appointments/history" },
  { label: "Lab Work", path: "/lab-work" },
  { label: "Calendar", path: "/calendar" },
  { label: "Subscription", path: "/subscription" },
  { label: "Add Doctors", path: "/doctors/add" },
  { label: "Assistant", path: "/assistant" },
  { label: "Medicine List", path: "/medicine" },
];

export default function Sidebar() {
  return (
    <Box bg="white" w="250px" minH="100vh" shadow="md" p={4}>
      <VStack align="stretch" spacing={4}>
        {links.map((link) => (
          <Link
            as={NextLink}
            href={link.path}
            key={link.label}
            color="app.primary"
            fontWeight="semibold"
            _hover={{ textDecoration: "none", color: "blue.500" }}
          >
            {link.label}
          </Link>
        ))}
      </VStack>
    </Box>
  );
}
