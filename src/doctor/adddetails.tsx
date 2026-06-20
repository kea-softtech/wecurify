/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Avatar,
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Grid,
  Heading,
  HStack,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Text,
  Textarea,
  useToast,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";

import {
  getDoctor,
  updateDoctor,
  type DoctorData,
} from "../app/api/doctorapi";

// interface DoctorData {
//   name: string;
//   gender: string;
//   personalEmail: string;
//   address: string;
//   bio?: string;
//   namespace?: string;
//   photo?: string;
// }

interface DoctorDetailsProps {
  doctorId: string;
  data?: () => void;
}

export default function DoctorDetails({ doctorId, data }: DoctorDetailsProps) {
  const toast = useToast();

  const isEditMode = !!doctorId;

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<any>({});

  const [updateData, setUpdateData] = useState<DoctorData>({
    name: "",
    gender: "",
    personalEmail: "",
    address: "",
    bio: "",
    namespace: "",
    photo: "",
    role: "",
  });

  // FETCH EXISTING DOCTOR DATA

  useEffect(() => {
    if (!doctorId) return;

    const fetchDoctorData = async () => {
      try {
        const response = await getDoctor(doctorId);

        if (response?.data) {
          setUpdateData(response.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchDoctorData();
  }, [doctorId]);

  // HANDLE INPUT CHANGE

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setUpdateData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // VALIDATION

  const validate = () => {
    const newErrors: any = {};

    if (!updateData.name) {
      newErrors.name = "Full name is required";
    }

    if (!updateData.gender) {
      newErrors.gender = "Gender is required";
    }

    if (!updateData.personalEmail) {
      newErrors.personalEmail = "Email is required";
    }

    if (!updateData.address) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT

  // const handleSubmit = async (
  //   e: React.FormEvent<HTMLFormElement>,
  // ) => {
  //   e.preventDefault();

  //   if (!validate()) return;

  //   try {
  //     setLoading(true);

  //     await insertDoctor(doctorId, updateData);

  //     toast({
  //       title: "Doctor info saved successfully",
  //       status: "success",
  //       duration: 3000,
  //       isClosable: true,
  //     });

  //     // MOVE TO NEXT TAB
  //     if (data) {
  //       data();
  //     }
  //   } catch (error) {
  //     console.error(error);

  //     toast({
  //       title: "Something went wrong",
  //       status: "error",
  //       duration: 3000,
  //       isClosable: true,
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      // doctorId comes from props
      await updateDoctor(doctorId, updateData);

      toast({
        title: "Doctor info saved successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      if (data) data();
    } catch (error) {
      console.error(error);
      toast({
        title: "Something went wrong",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box bg="gray.50" minH="100vh" py={10} px={4}>
      <Box
        maxW="7xl"
        mx="auto"
        bg="white"
        p={10}
        borderRadius="3xl"
        boxShadow="xl"
      >
        <Heading mb={8} size="lg">
          Doctor Personal Information
        </Heading>

        <form onSubmit={handleSubmit}>
          <Grid
            templateColumns={{
              base: "1fr",
              lg: "350px 1fr",
            }}
            gap={10}
          >
            {/* LEFT SIDE */}

            <Box>
              <Flex
                direction="column"
                align="center"
                bg="gray.50"
                p={8}
                borderRadius="2xl"
              >
                <Avatar size="2xl" src={updateData.photo} mb={5} />

                <Text fontWeight="semibold" mb={3}>
                  Upload Doctor Photo
                </Text>

                {/* GENDER */}

                <Box w="full" mt={8}>
                  <FormControl isInvalid={errors.gender}>
                    <FormLabel>Gender</FormLabel>

                    <RadioGroup
                      value={updateData.gender}
                      onChange={(value) =>
                        setUpdateData((prev) => ({
                          ...prev,
                          gender: value,
                        }))
                      }
                    >
                      <HStack spacing={6}>
                        <Radio value="female">Female</Radio>
                        <Radio value="male">Male</Radio>
                        <Radio value="other">Other</Radio>
                      </HStack>
                    </RadioGroup>

                    <FormErrorMessage>{errors.gender}</FormErrorMessage>
                  </FormControl>
                </Box>

                {/* NAMESPACE */}

                <Box w="full" mt={6}>
                  <FormControl>
                    <FormLabel>Namespace</FormLabel>

                    <Input
                      name="namespace"
                      value={updateData.namespace}
                      onChange={handleInputChange}
                      placeholder="namespace"
                    />

                    <Text mt={2} fontSize="sm" color="gray.500">
                      .wecurify.com
                    </Text>
                  </FormControl>
                </Box>
              </Flex>
            </Box>

            {/* RIGHT SIDE */}

            <Stack spacing={6}>
              {/* NAME */}

              <FormControl isInvalid={errors.name}>
                <FormLabel>Full Name</FormLabel>

                <Input
                  name="name"
                  value={updateData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  size="lg"
                />

                <FormErrorMessage>{errors.name}</FormErrorMessage>
              </FormControl>

              {/* EMAIL */}

              <FormControl isInvalid={errors.personalEmail}>
                <FormLabel>Email Address</FormLabel>

                <Input
                  type="email"
                  name="personalEmail"
                  value={updateData.personalEmail}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                  size="lg"
                />

                <FormErrorMessage>{errors.personalEmail}</FormErrorMessage>
              </FormControl>

              {/* ADDRESS */}

              <FormControl isInvalid={errors.address}>
                <FormLabel>City & Area</FormLabel>

                <Input
                  name="address"
                  value={updateData.address}
                  onChange={handleInputChange}
                  placeholder="Enter address"
                  size="lg"
                />

                <FormErrorMessage>{errors.address}</FormErrorMessage>
              </FormControl>

              {/* BIO */}

              <FormControl>
                <FormLabel>Bio</FormLabel>

                <Textarea
                  name="bio"
                  value={updateData.bio}
                  onChange={handleInputChange}
                  placeholder="Write doctor bio..."
                  rows={6}
                />
              </FormControl>

              {/* BUTTONS */}

              <Flex gap={4} pt={4}>
                <Button
                  colorScheme="blue"
                  type="submit"
                  size="lg"
                  isLoading={loading}
                >
                  Save Information
                </Button>

                <Button variant="outline" size="lg" onClick={data}>
                  Next
                </Button>
              </Flex>
            </Stack>
          </Grid>
        </form>
      </Box>
    </Box>
  );
}
