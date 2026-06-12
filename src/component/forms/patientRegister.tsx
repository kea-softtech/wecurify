"use client";

import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Text,
  Textarea,
  useToast,
} from "@chakra-ui/react";

import { EmailIcon, PhoneIcon } from "@chakra-ui/icons";

import {
  creatPatient,
  getPatientdetails,
  updatePatient,
  // updatePatient,
} from "@/src/app/api/patientApi";
import { calculateAge } from "@/src/lib/helperfunction";
import { bloodGroups, genderOptions } from "../constants/wecurify";

interface RegistrationProps {
  patientId?: string;
}

function PatientRegistrationForm({ patientId }: RegistrationProps) {
  const toast = useToast();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    birthdate: "",
    age: "",
    gender: "",
    bloodGroup: "",
    email: "",
    emergencyContact: "",
    weight: "",
    height: "",
    address: "",
  });

  useEffect(() => {
    if (patientId) {
      const fetchData = async () => {
        try {
          const p = await getPatientdetails(patientId);

          const res = p.data;

          setFormData({
            fullName: res?.fullName || "",
            mobile: res?.mobile || "",
            birthdate: res?.birthdate
              ? new Date(res.birthdate).toISOString().split("T")[0]
              : "",
            age: res?.age?.toString() || "",
            gender: res?.gender || "",
            bloodGroup: res?.bloodGroup || "",
            email: res?.email || "",
            emergencyContact: res?.emergencyContact || "",
            weight: res?.weight?.toString() || "",
            height: res?.height?.toString() || "",
            address: res?.address || "",
          });
        } catch (error) {
          console.error(error);
        }
      };
      fetchData();
    }
  }, [patientId]);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      age: calculateAge(value).toString(),
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (patientId) {
        await updatePatient(patientId, {
          fullName: formData.fullName,
          mobile: formData.mobile,
          birthdate: formData.birthdate ? new Date(formData.birthdate) : null,
          age: formData.age ? Number(formData.age) : null,
          gender: formData.gender,
          bloodGroup: formData.bloodGroup,
          email: formData.email,
          emergencyContact: formData.emergencyContact,
          weight: formData.weight ? Number(formData.weight) : null,
          height: formData.height ? Number(formData.height) : null,
          address: formData.address,
        });

        toast({
          title: "Patient updated successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top-right",
        });
      } else {
        await creatPatient({
          fullName: formData.fullName,
          mobile: formData.mobile,
          mpin: "123456",
          birthdate: formData.birthdate ? new Date(formData.birthdate) : null,
          age: formData.age ? Number(formData.age) : null,
          gender: formData.gender,
          bloodGroup: formData.bloodGroup,
          email: formData.email,
          emergencyContact: formData.emergencyContact,
          weight: formData.weight ? Number(formData.weight) : null,
          height: formData.height ? Number(formData.height) : null,
          address: formData.address,
        });
        toast({
          title: "Patient added successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top-right",
        });
      }
    } catch (error) {
      console.error(error);

      toast({
        title: "Failed to update patient",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={6} bg="white" borderRadius="lg" boxShadow="sm">
      <Flex justify="space-between" align="center" mb={2}>
        <Heading size="md" fontWeight="500">
          Patient Details
        </Heading>

        <Text fontSize="xs" color="gray.400">
          * required fields
        </Text>
      </Flex>

      <Divider mb={5} />

      <Grid
        templateColumns={{
          base: "1fr",
          md: "1fr 1fr",
        }}
        gap={4}
        mb={4}
      >
        <GridItem>
          <FormControl isRequired>
            <FormLabel>Full Name</FormLabel>

            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <i className="ti ti-user" />
              </InputLeftElement>

              <Input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
              />
            </InputGroup>
          </FormControl>
        </GridItem>

        <GridItem>
          <FormControl isRequired>
            <FormLabel>Mobile Number</FormLabel>

            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <PhoneIcon boxSize={3.5} />
              </InputLeftElement>

              <Input
                name="mobile"
                type="tel"
                maxLength={10}
                value={formData.mobile}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                  }))
                }
                placeholder="Enter mobile number"
              />
            </InputGroup>
          </FormControl>
        </GridItem>
      </Grid>

      <Grid
        templateColumns={{
          base: "1fr",
          md: "1fr 1fr 1fr",
        }}
        gap={4}
        mb={4}
      >
        <GridItem>
          <FormControl>
            <FormLabel>Birthdate</FormLabel>

            <Input
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={(e) => {
                const value = e.target.value;

                setFormData((prev) => ({
                  ...prev,
                  birthdate: value,
                  age: calculateAge(value).toString(),
                }));
              }}
            />
          </FormControl>
        </GridItem>

        <GridItem>
          <FormControl>
            <FormLabel>Age</FormLabel>

            <Input
              name="age"
              maxLength={3}
              value={formData.age}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  age: e.target.value.replace(/\D/g, ""),
                }))
              }
              placeholder="25"
            />
          </FormControl>
        </GridItem>

        <GridItem>
          <FormControl>
            <FormLabel>Gender</FormLabel>

            <Select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              placeholder="Select gender"
            >
              {genderOptions.map((g) => (
                <option key={g.id} value={g.name}>
                  {g.name}
                </option>
              ))}
            </Select>
          </FormControl>
        </GridItem>
      </Grid>

      <Grid
        templateColumns={{
          base: "1fr",
          md: "1fr 1fr 1fr",
        }}
        gap={4}
        mb={4}
      >
        <GridItem>
          <FormControl>
            <FormLabel>Blood Group</FormLabel>

            <Select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              placeholder="Select"
            >
              {bloodGroups.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </Select>
          </FormControl>
        </GridItem>

        <GridItem>
          <FormControl>
            <FormLabel>Weight (kg)</FormLabel>

            <Input
              name="weight"
              value={formData.weight}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  weight: e.target.value.replace(/[^0-9.]/g, ""),
                }))
              }
              placeholder="70"
            />
          </FormControl>
        </GridItem>

        <GridItem>
          <FormControl>
            <FormLabel>Height (cm)</FormLabel>

            <Input
              name="height"
              value={formData.height}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  height: e.target.value.replace(/[^0-9.]/g, ""),
                }))
              }
              placeholder="175"
            />
          </FormControl>
        </GridItem>
      </Grid>

      <Grid
        templateColumns={{
          base: "1fr",
          md: "1fr 1fr",
        }}
        gap={4}
        mb={4}
      >
        <GridItem>
          <FormControl>
            <FormLabel>Email Address</FormLabel>

            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <EmailIcon boxSize={3.5} />
              </InputLeftElement>

              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
            </InputGroup>
          </FormControl>
        </GridItem>

        <GridItem>
          <FormControl>
            <FormLabel>Emergency Contact</FormLabel>

            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <PhoneIcon boxSize={3.5} />
              </InputLeftElement>

              <Input
                name="emergencyContact"
                type="tel"
                maxLength={10}
                value={formData.emergencyContact}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    emergencyContact: e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10),
                  }))
                }
                placeholder="Emergency contact"
              />
            </InputGroup>
          </FormControl>
        </GridItem>
      </Grid>

      <Box mb={6}>
        <FormControl>
          <FormLabel>Address</FormLabel>

          <Textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter patient address"
            resize="vertical"
          />
        </FormControl>
      </Box>

      <Flex justify="flex-end">
        <Button
          colorScheme="blue"
          onClick={handleSubmit}
          isLoading={loading}
          leftIcon={<i className="ti ti-device-floppy" />}
        >
          Save Patient
        </Button>
      </Flex>
    </Box>
  );
}

export default PatientRegistrationForm;
