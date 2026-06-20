"use client";

import { getChildDoctor } from "@/src/app/api/doctorapi";
import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Divider,
  Flex,
  Grid,
  Heading,
  HStack,
  IconButton,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaEdit,
  FaEnvelope,
  FaPhoneAlt,
  FaTrash,
  FaUserMd,
} from "react-icons/fa";
import { useHeader } from "../component/ui/headercontext";

interface Doctor {
  _id: string;
  name: string;
  mobile: string;
  personalEmail: string;
  isDeleted?: boolean;
}

interface DoctorListProps {
  doctorId: string;
}

export default function DoctorPractitionarList({ doctorId }: DoctorListProps) {
  const router = useRouter();
  const [doctorList, setDoctorList] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { setHeader } = useHeader();
  useEffect(() => {
    setHeader({
      title: "Doctors",
      actions: [
        {
          label: "Add Doctor",
          onClick: () => {
            router.push(`/doctor/${doctorId}/childdoctor`);
          },
        },
      ],
    });
  }, []);

  useEffect(() => {
    const getAllDoctors = async () => {
      try {
        const res = await getChildDoctor(doctorId);
        setDoctorList(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    getAllDoctors();
  }, [doctorId]);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?",
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/doctors/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setDoctorList((prev) => prev.filter((doc) => doc._id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <Flex justify="center" align="center" minH="300px">
        <Spinner size="xl" thickness="4px" color="blue.500" />
      </Flex>
    );
  }

  if (doctorList.length === 0) {
    return (
      <Flex direction="column" align="center" justify="center" py={20}>
        <FaUserMd size={50} color="#A0AEC0" />

        <Heading size="md" mt={4} mb={2}>
          No Practitioners Found
        </Heading>

        <Text color="gray.500">Add your first doctor to get started.</Text>
      </Flex>
    );
  }

  return (
    <>
      <Flex
        justify="space-between"
        align="center"
        mb={8}
        flexWrap="wrap"
        gap={4}
      >
        <Box>
          <Heading size="lg">Practitioners</Heading>

          <Text color="gray.500">Manage all registered doctors</Text>
        </Box>

        <Badge
          colorScheme="blue"
          px={4}
          py={2}
          borderRadius="full"
          fontSize="sm"
        >
          {doctorList.length} Doctors
        </Badge>
      </Flex>

      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(2,1fr)",
          lg: "repeat(3,1fr)",
        }}
        gap={6}
      >
        {doctorList.map((doctor) => (
          <Card
            key={doctor._id}
            borderRadius="2xl"
            overflow="hidden"
            border="1px solid"
            borderColor="gray.100"
            boxShadow="sm"
            transition="all 0.2s ease"
            _hover={{
              transform: "translateY(-5px)",
              boxShadow: "xl",
            }}
          >
            <CardBody p={5}>
              <Flex align="center" gap={4} mb={5}>
                <Flex
                  w="60px"
                  h="60px"
                  borderRadius="full"
                  bg="blue.50"
                  align="center"
                  justify="center"
                >
                  <FaUserMd size={26} color="#3182CE" />
                </Flex>

                <Box flex={1}>
                  <Heading size="sm">Dr. {doctor.name}</Heading>

                  <Badge mt={2} colorScheme="green" borderRadius="full" px={3}>
                    Active
                  </Badge>
                </Box>
              </Flex>

              <VStack align="stretch" spacing={3} mb={5}>
                <Flex align="center" gap={3}>
                  <FaPhoneAlt size={14} color="#718096" />
                  <Text fontSize="sm">{doctor.mobile}</Text>
                </Flex>

                <Flex align="center" gap={3}>
                  <FaEnvelope size={14} color="#718096" />
                  <Text fontSize="sm" noOfLines={1}>
                    {doctor.personalEmail}
                  </Text>
                </Flex>
              </VStack>

              <Divider mb={4} />

              <HStack spacing={2}>
                <Button
                  flex={1}
                  colorScheme="blue"
                  leftIcon={<FaUserMd />}
                  //   onClick={() => router.push(`/doctors/clinics/${doctor._id}`)}
                >
                  Continue
                </Button>

                <IconButton
                  aria-label="Edit Doctor"
                  icon={<FaEdit />}
                  variant="outline"
                  colorScheme="blue"
                  //   onClick={() => router.push(`/doctors/update/${doctor._id}`)}
                />

                <IconButton
                  aria-label="Delete Doctor"
                  icon={<FaTrash />}
                  variant="outline"
                  colorScheme="red"
                  onClick={() => handleDelete(doctor._id)}
                />
              </HStack>
            </CardBody>
          </Card>
        ))}
      </Grid>
    </>
  );
}
