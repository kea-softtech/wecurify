"use client";

import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Spinner,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { searchPatients } from "@/src/app/api/patientApi";
import { Patient } from "../../constants/wecurify";
import PatientCard from "../../ui/patientCard";

interface Props {
  doctorId?: string;
}

export default function PatientSearch({ doctorId }: Props) {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!search.trim()) {
      setPatients([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const res = await searchPatients(search);

        setPatients(res.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <Box maxW="900px" mx="auto" p={6}>
      <VStack align="stretch" spacing={6}>
        <Heading size="md">Search Patient</Heading>

        <InputGroup>
          <InputLeftElement>
            <SearchIcon />
          </InputLeftElement>

          <Input
            placeholder="Search by mobile number or patient name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </InputGroup>

        {loading && (
          <Flex justify="center">
            <Spinner />
          </Flex>
        )}

        {!loading && patients.length > 0 && (
          <Stack spacing={4}>
            {patients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onBook={() =>
                  router.push(
                    `/doctor/${doctorId}/appointments/${patient.id}/patient-profile`,
                  )
                }
              />
            ))}
          </Stack>
        )}

        {!loading && search && patients.length === 0 && (
          <Card>
            <CardBody>
              <VStack spacing={4}>
                <Text>No patient found</Text>

                <Button
                  colorScheme="green"
                  onClick={() =>
                    router.push(`/doctor/${doctorId}/appointments/register`)
                  }
                >
                  Register New Patient
                </Button>
              </VStack>
            </CardBody>
          </Card>
        )}
      </VStack>
    </Box>
  );
}
