"use client";

import { ChevronDownIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { Box, Divider, HStack, Link, Text, VStack } from "@chakra-ui/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BiClinic } from "react-icons/bi";
import {
  FiArchive,
  FiCalendar,
  FiClock,
  FiCpu,
  FiCreditCard,
  FiDroplet,
  FiFileText,
  FiHome,
  FiList,
  FiPackage,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";
interface SidebarProps {
  doctorId?: string;
}

export default function Sidebar({ doctorId }: SidebarProps) {
  const [openMenu, setOpenMenu] = useState({
    Reports: false,
    Inventory: false,
  });
  const pathname = usePathname();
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
      label: "Lab Work",
      path: `/doctor/${doctorId}/lab-work`,
      icon: FiDroplet,
    },
    { label: "Calendar", path: `/doctor/${doctorId}/calendar`, icon: FiList },
    {
      label: "Add Doctors",
      path: `/doctor/${doctorId}/doctorpractitionars`,
      icon: FiUserPlus,
    },
    { label: "Clinic", path: `/doctor/${doctorId}/clinic`, icon: BiClinic },
    {
      label: "Patients",
      path: `/doctor/${doctorId}/patients`,
      icon: FiUsers,
    },
    { label: "Assistant", path: `/doctor/${doctorId}/assistant`, icon: FiCpu },
    // {
    //   label: "Reports",
    //   path: `/doctor/${doctorId}/reports/labworklist`,
    //   icon: FiFileText,
    // },
    {
      label: "Reports",
      icon: FiFileText,
      children: [
        {
          label: "Payment",
          path: `/doctor/${doctorId}/reports/payment`,
          icon: FiCreditCard,
        },
        {
          label: "Lab Work",
          path: `/doctor/${doctorId}/reports/labworklist`,
          icon: FiDroplet,
        },
        {
          label: "Reports",
          path: `/doctor/${doctorId}/reports/reportchart`,
          icon: FiFileText,
        },
      ],
    },
    // {
    //   label: "Inventory",
    //   path: `/doctor/${doctorId}/inventory`,
    //   icon: FiArchive,
    // },
    {
      label: "Inventory",
      icon: FiArchive,
      children: [
        {
          label: "In Stock",
          path: `/doctor/${doctorId}/inventory/inwards`,
          icon: FiPackage,
        },
        {
          label: "Stock Report",
          path: `/doctor/${doctorId}/inventory/outwards`,
          icon: FiArchive,
        },
      ],
    },
  ];
  return (
    <Box bg="gray.50" w="250px" minH="100vh" shadow="md" p={4}>
      <VStack align="stretch" spacing={0}>
        {links.map((link, index) => {
          const Icon = link.icon;

          if (link.children) {
            const isParentActive = link.children.some(
              (child) => pathname === child.path,
            );
            const isActive = pathname === link.path;
            return (
              <Box key={link.label}>
                <HStack
                  justify="space-between"
                  align="center"
                  cursor="pointer"
                  fontSize="md"
                  py={3}
                  px={2}
                  bg={isParentActive ? "gray.100" : "transparent"}
                  color={isParentActive ? "blue.600" : "app.primary"}
                  fontWeight={isActive ? "bold" : "medium"}
                  _hover={{
                    bg: "gray.100",
                    color: "blue.600",
                  }}
                  onClick={() =>
                    setOpenMenu((prev) => ({
                      ...prev,
                      [link.label]: !prev[link.label as keyof typeof prev],
                    }))
                  }
                >
                  <HStack spacing={3}>
                    <Icon size={16} />
                    <Text>{link.label}</Text>
                  </HStack>

                  {openMenu[link.label as keyof typeof openMenu] ? (
                    <ChevronDownIcon boxSize={5} />
                  ) : (
                    <ChevronRightIcon boxSize={5} />
                  )}
                </HStack>

                {openMenu[link.label as keyof typeof openMenu] && (
                  <VStack align="stretch" spacing={0}>
                    {link.children.map((child) => {
                      const ChildIcon = child.icon;
                      const isChildActive = pathname === child.path;
                      return (
                        <Link
                          key={child.label}
                          as={NextLink}
                          href={child.path}
                          display="block"
                          fontSize="md"
                          py={3}
                          px={12}
                          bg={isChildActive ? "gray.100" : "transparent"}
                          color={isChildActive ? "blue.600" : "app.primary"}
                          // fontWeight={isChildActive ? "bold" : "medium"}
                        >
                          <HStack spacing={3}>
                            <ChildIcon size={16} />
                            <Text>{child.label}</Text>
                          </HStack>
                        </Link>
                      );
                    })}
                  </VStack>
                )}
                {index < links.length - 1 && <Divider />}
              </Box>
            );
          }
          const isActive = pathname === link.path;
          return (
            <Box key={link.label}>
              <Link
                as={NextLink}
                href={link.path}
                display="block"
                py={3}
                px={2}
                fontSize="md"
                bg={isActive ? "gray.100" : "transparent"}
                color={isActive ? "blue.600" : "app.primary"}
                fontWeight={isActive ? "bold" : "medium"}
                _hover={{
                  bg: "gray.100",
                  textDecoration: "none",
                  color: "blue.600",
                }}
              >
                <HStack spacing={3}>
                  <Icon size={18} />
                  <Text>{link.label}</Text>
                </HStack>
              </Link>
              {index < links.length - 1 && <Divider />}
            </Box>
          );
        })}
        {/* {links.map((link, index) => {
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
        })} */}
      </VStack>
    </Box>
  );
}
