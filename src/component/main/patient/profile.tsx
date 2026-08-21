"use client";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Grid,
  GridItem,
  Heading,
  HStack,
  Icon,
  IconButton,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
  VStack,
} from "@chakra-ui/react";
import { useEffect, type ElementType } from "react";

import {
  FiCalendar,
  FiDroplet,
  FiEdit,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { Patient } from "../../interfaces/wecurify";
import { useHeader } from "../../ui/headercontext";

interface Props {
  patient: Patient;
  onEdit?: () => void;
  onBooking?: () => void;
}

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon: ElementType;
  label: string;
  value?: string | number | null;
}) => (
  <Flex justify="space-between" py={3}>
    <HStack spacing={3}>
      <Icon as={icon} color="blue.500" />
      <Text color="gray.600">{label}</Text>
    </HStack>

    <Text fontWeight="600">{value || "-"}</Text>
  </Flex>
);

export default function PatientProfile({ patient, onEdit, onBooking }: Props) {
  const { setHeader } = useHeader();
  useEffect(() => {
    setHeader({
      title: "Patient Info",
    });
  }, []);
  return (
    <Stack spacing={6}>
      <Card shadow="md">
        <CardBody>
          <Flex justify="space-between" align="center" wrap="wrap" gap={6}>
            <HStack spacing={5}>
              <Avatar size="xl" name={patient.fullName || ""} />

              <VStack align="start" spacing={1}>
                <Heading size="md">
                  {patient.fullName || "Unknown Patient"}
                </Heading>

                <HStack>
                  <Badge colorScheme="blue">{patient.gender || "-"}</Badge>

                  <Badge colorScheme="green">
                    {patient.age ? `${patient.age} Years` : "-"}
                  </Badge>

                  <Badge colorScheme="red">{patient.bloodGroup || "-"}</Badge>
                </HStack>

                <Text color="gray.600">{patient.mobile}</Text>
              </VStack>
            </HStack>

            <HStack>
              {/* <Button leftIcon={<FiEdit />} colorScheme="blue" onClick={onEdit}> Edit Profile </Button> */}
              <Tooltip label="Edit profile">
                <IconButton
                  aria-label="Edit Profile"
                  icon={<FiEdit />}
                  bgColor="app.primary"
                  color="app.color"
                  onClick={onEdit}
                />
              </Tooltip>
              {/* <Button
                leftIcon={<FaRegCalendarPlus />}
                colorScheme="blue"
                onClick={onBooking}
              >
                Book Appointment
              </Button> */}
              <Button
                bgColor="app.primary"
                color="app.color"
                onClick={onBooking}
              >
                Select Clinic
              </Button>
            </HStack>
          </Flex>
        </CardBody>
      </Card>

      {/* Quick Stats */}
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
        <Card>
          <CardBody>
            <Text color="gray.500" mb={1}>
              Height
            </Text>

            <Heading size="lg">{patient.height ?? "-"} cm</Heading>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Text color="gray.500" mb={1}>
              Weight
            </Text>

            <Heading size="lg">{patient.weight ?? "-"} kg</Heading>
          </CardBody>
        </Card>
      </SimpleGrid>

      <Grid
        templateColumns={{
          base: "1fr",
          xl: "1fr 1fr",
        }}
        gap={6}
      >
        {/* Personal */}
        <GridItem>
          <Card>
            <CardBody>
              <Heading size="md" mb={4}>
                Personal Information
              </Heading>

              <Stack divider={<Box h="1px" bg="gray.100" />}>
                <InfoRow icon={FiUser} label="Gender" value={patient.gender} />

                <InfoRow
                  icon={FiCalendar}
                  label="Date of Birth"
                  value={
                    patient.birthdate
                      ? new Date(patient.birthdate).toLocaleDateString()
                      : "-"
                  }
                />

                <InfoRow
                  icon={FiDroplet}
                  label="Blood Group"
                  value={patient.bloodGroup}
                />
              </Stack>
            </CardBody>
          </Card>
        </GridItem>

        {/* Contact */}
        <GridItem>
          <Card>
            <CardBody>
              <Heading size="md" mb={4}>
                Contact Information
              </Heading>

              <Stack divider={<Box h="1px" bg="gray.100" />}>
                <InfoRow icon={FiPhone} label="Mobile" value={patient.mobile} />

                <InfoRow icon={FiMail} label="Email" value={patient.email} />

                <InfoRow
                  icon={FiPhone}
                  label="Emergency Contact"
                  value={patient.emergencyContact}
                />

                <InfoRow
                  icon={FiMapPin}
                  label="Address"
                  value={patient.address}
                />
              </Stack>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>
    </Stack>
  );
}
