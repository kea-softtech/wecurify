"use client";

import { Box, Flex, VStack, Text, Icon, HStack } from "@chakra-ui/react";
import {
  FiCalendar,
  FiHome,
  FiClipboard,
  FiActivity,
  FiUsers,
} from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { GoHistory } from "react-icons/go";
const menuItems = [
  {
    name: "Dashboard",
    icon: FiHome,
    path: "/doctor",
  },
  {
    name: "Appointments",
    icon: FiCalendar,
    path: "/doctor/appointments",
  },
  {
    name: "Appointments History",
    icon: GoHistory,
    path: "",
  },
  {
    name: "Clinic",
    icon: FiClipboard,
    path: "/doctor/clinic",
  },
  {
    name: "Lab Work",
    icon: FiActivity,
    path: "/doctor/lab-work",
  },
  {
    name: "Patients",
    icon: FiUsers,
    path: "/doctor/patients",
  },
  // {
  //   name: "Calendar",
  //   icon: FiActivity,
  //   path: "/doctor/lab-work",
  // },
  // {
  //   name: "Subscription",
  //   icon: FiActivity,
  //   path: "/doctor/lab-work",
  // },
];

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Flex h="100vh" bg="gray.50">
      <Box
        w="260px"
        bg="white"
        borderRight="1px solid"
        borderColor="gray.200"
        p={4}
      >
        <Text fontSize="2xl" fontWeight="bold" mb={8} color="blue.600">
          Doctor Panel
        </Text>

        <VStack align="stretch" spacing={2}>
          {menuItems.map((item) => {
            const isActive = pathname === item.path;

            return (
              <Link href={item.path} key={item.name}>
                <HStack
                  spacing={4}
                  px={4}
                  py={3}
                  borderRadius="lg"
                  cursor="pointer"
                  bg={isActive ? "blue.500" : "transparent"}
                  color={isActive ? "white" : "gray.700"}
                  _hover={{
                    bg: isActive ? "blue.500" : "gray.100",
                  }}
                  transition="0.2s"
                >
                  <Icon as={item.icon} boxSize={5} />

                  <Text fontWeight="medium">{item.name}</Text>
                </HStack>
              </Link>
            );
          })}
        </VStack>
      </Box>

      <Box flex={1} p={4}>
        {children}
      </Box>
    </Flex>
  );
}
