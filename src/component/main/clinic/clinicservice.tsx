"use client";

import {
  Box,
  Button,
  Checkbox,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Service } from "@prisma/client";
import { useEffect, useState } from "react";
import { ClinicServicesIB } from "../../constants/wecurify";

interface ClinicServicesProps {
  clinic: any;
  services: Service[];
  onUpdate: (serviceIds: string[]) => Promise<void>;
}

export default function ClinicServices({
  clinic,
  services,
  onUpdate,
}: ClinicServicesProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  useEffect(() => {
    if (clinic?.services) {
      setSelectedServices(clinic.services.map((item: any) => item.serviceId));
    }
  }, [clinic]);

  const handleToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  return (
    <Box
      bg="white"
      p={5}
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
    >
      <Text fontSize="xl" fontWeight="bold" mb={6}>
        Clinic Services
      </Text>

      <VStack align="stretch">
        <SimpleGrid columns={2} spacing={4}>
          {services.map((s) => (
            <Checkbox
              key={s.id}
              isChecked={selectedServices.includes(s.id)}
              onChange={() => handleToggle(s.id)}
            >
              {s.name}
            </Checkbox>
          ))}
        </SimpleGrid>

        <Button
          mt={6}
          colorScheme="blue"
          onClick={() => onUpdate(selectedServices)}
        >
          Update Services
        </Button>
      </VStack>
    </Box>
  );
}
