"use client";

import {
  Box,
  Button,
  Flex,
  Image,
  Input,
  Text,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react";

import { updateClinicInfo } from "@/src/app/api/clinicapi";
import { useEffect, useState } from "react";
import { ClinicGeneralInfo } from "../../interfaces/wecurify";

interface ClinicInfoProps {
  clinic: ClinicGeneralInfo | null;
}

export default function ClinicInfo({ clinic }: ClinicInfoProps) {
  const toast = useToast();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    clinicName: "",
    address: "",
    clinicNumber: "",
    accountNumber: "",
    IFSCcode: "",
  });

  useEffect(() => {
    if (clinic) {
      setFormData({
        clinicName: clinic.clinicName || "",
        address: clinic.address || "",
        clinicNumber: clinic.clinicNumber || "",
        accountNumber: clinic.accountNumber || "",
        IFSCcode: clinic.IFSCcode || "",
      });
    }
  }, [clinic]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUpdate = async () => {
    if (!clinic?.id) return;

    try {
      setLoading(true);

      await updateClinicInfo(clinic.id, formData);

      toast({
        title: "Clinic updated successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.log(error);

      toast({
        title: "Failed to update clinic",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const logo = clinic?.document?.[0]?.fileUrl;

  return (
    <Box
      bg="white"
      p={5}
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
      h="100%"
    >
      <Text fontSize="xl" fontWeight="bold" mb={6}>
        Clinic Information
      </Text>

      {/* LOGO */}
      <Flex justify="center" mb={6}>
        <Box position="relative">
          <Box
            h="150px"
            w="150px"
            borderRadius="full"
            overflow="hidden"
            border="2px dashed"
            borderColor="gray.400"
            bg="gray.100"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {logo ? (
              <Image
                src={logo}
                alt="Clinic Logo"
                objectFit="cover"
                w="100%"
                h="100%"
              />
            ) : (
              <Text fontSize="sm" color="gray.500">
                Upload Logo
              </Text>
            )}
          </Box>

          <Button
            size="xs"
            colorScheme="blue"
            position="absolute"
            bottom="0"
            right="0"
            borderRadius="full"
          >
            Edit
          </Button>
        </Box>
      </Flex>

      {/* FORM */}
      <VStack spacing={4} align="stretch">
        <Input
          placeholder="Clinic Name"
          value={formData.clinicName}
          onChange={(e) => handleChange("clinicName", e.target.value)}
        />

        <Textarea
          placeholder="Address"
          value={formData.address}
          onChange={(e) => handleChange("address", e.target.value)}
        />

        <Input
          placeholder="Clinic Number"
          value={formData.clinicNumber}
          onChange={(e) => handleChange("clinicNumber", e.target.value)}
        />

        <Input
          placeholder="Account Number"
          value={formData.accountNumber}
          onChange={(e) => handleChange("accountNumber", e.target.value)}
        />

        <Input
          placeholder="IFSC Code"
          value={formData.IFSCcode}
          onChange={(e) => handleChange("IFSCcode", e.target.value)}
        />
      </VStack>

      <Button
        mt={8}
        colorScheme="blue"
        w="full"
        onClick={handleUpdate}
        isLoading={loading}
      >
        Update Clinic
      </Button>
    </Box>
  );
}
