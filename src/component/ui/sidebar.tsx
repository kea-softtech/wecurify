"use client";

import { VStack, Box, Link, HStack, Text, Divider } from "@chakra-ui/react";
import NextLink from "next/link";
import {
  FiHome,
  FiCalendar,
  FiClock,
  FiDroplet,
  FiList,
  FiUserPlus,
  FiCpu,
  FiFileText,
  FiArchive,
  FiUsers,
} from "react-icons/fi";
import { BiClinic } from "react-icons/bi";
interface SidebarProps {
  doctorId?: string;
}

export default function Sidebar({ doctorId }: SidebarProps) {
  const links = [
    { label: "Dashboard", path: `/doctor/${doctorId}/dashboard`, icon: FiHome },
    {
      label: "Appointments",
      path: `/doctor/${doctorId}/appointments`,
      icon: FiCalendar,
    },
    {
      label: "Appointments History",
      path: `/doctor/${doctorId}/appointments/history`,
      icon: FiClock,
    },
    {
      label: "Tourist Appointments",
      path: `/doctor/${doctorId}/touristapt`,
      icon: FiCalendar,
    },
    {
      label: "Lab Work",
      path: `/doctor/${doctorId}/lab-work`,
      icon: FiDroplet,
    },
    { label: "Calendar", path: "/calendar", icon: FiList },
    {
      label: "Add Doctors",
<<<<<<< HEAD
      path: `/doctor/${doctorId}/doctorpractitionars`,
=======
      path: `/doctor/${doctorId}/childdoctor`,
>>>>>>> 6515a7e (Initial import)
      icon: FiUserPlus,
    },
    { label: "Clinic", path: `/doctor/${doctorId}/clinic`, icon: BiClinic },
    {
      label: "Patients",
      path: `/doctor/${doctorId}/patients`,
      icon: FiUsers,
    },
    { label: "Assistant", path: "/assistant", icon: FiCpu },
    { label: "Reports", path: "/reports", icon: FiFileText },
    { label: "Inventory", path: "/inventory", icon: FiArchive },
  ];
  return (
    <Box bg="gray.50" w="250px" minH="100vh" shadow="md" p={4}>
      <VStack align="stretch" spacing={0}>
        {links.map((link, index) => {
          const Icon = link.icon;
          return (
            <Box key={link.label}>
              <Link
                as={NextLink}
                href={link.path}
                color="app.primary"
                fontWeight="medium"
                fontSize="md"
                lineHeight="1.8"
                py={3}
                px={2}
                _hover={{
                  textDecoration: "none",
                  color: "blue.600",
                  bg: "gray.100",
                }}
                display="block"
              >
                <HStack spacing={3}>
                  <Icon size={18} />
                  <Text>{link.label}</Text>
                </HStack>
              </Link>
              {index < links.length - 1 && <Divider borderColor="gray.300" />}
            </Box>
          );
        })}
      </VStack>
    </Box>
  );
}
