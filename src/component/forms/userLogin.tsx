"use client";
import { loginDoctor } from "@/src/app/api/doctorapi";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  VStack,
  Text,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import React, { FormEvent, useState } from "react";
import { createPatientMpin } from "@/src/app/api/patientApi";

const UsersLogin = () => {
  const [mobile, setMobile] = useState("");
  const [mpin, setMpin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      if (mobile.length !== 10) {
        setError("Mobile number must be 10 digits");
        return;
      }

      // MPIN validation
      if (mpin.length !== 6) {
        setError("MPIN must be 6 digits");
        return;
      }

      // Login API
      const res = await createPatientMpin({
        mobile,
        mpin,
      });

      console.log("LOGIN SUCCESS =====>", res);

      router.push(`/doctor/${res.doctor.id}/edit`);
    } catch (error) {
      console.log("LOGIN ERROR =====>", error);

      setError("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Flex
      direction="column"
      minH="100vh"
      bg="gray.50"
      align="center"
      justify="center"
      p={4}
    >
      <Box
        as="form"
        bg="white"
        color="black"
        p={6}
        rounded="md"
        shadow="lg"
        w="md"
        m={0}
        textAlign="center"
      >
        <Heading
          as="h1"
          size="lg"
          mb={1}
          color="#1a3c8b"
          fontWeight="bold"
          textAlign="left"
        >
          Login to WeCurify
        </Heading>

        <Text color="gray.500" fontSize="sm" mb={6} textAlign="left">
          Enter your mobile number and MPIN
        </Text>

        <VStack spacing={4} align="stretch">
          {/* Mobile Number */}
          <FormControl>
            <FormLabel color="app.gray">Mobile Number</FormLabel>

            <Input
              placeholder="Enter mobile number"
              type="tel"
              value={mobile}
              maxLength={10}
              onChange={(e) => setMobile(e.target.value)}
            />
          </FormControl>

          {/* MPIN */}
          <FormControl>
            <FormLabel color="app.gray">Enter MPIN</FormLabel>

            <Input
              placeholder="Enter 6-digit MPIN"
              type="password"
              value={mpin}
              maxLength={6}
              onChange={(e) => setMpin(e.target.value)}
            />
          </FormControl>

          {/* Login Button */}
          <Button
            type="submit"
            bg="#1a3c8b"
            color="white"
            _hover={{ bg: "#16306d" }}
            w="full"
            isLoading={loading}
            loadingText="Saving in..."
          >
            Register
          </Button>

          {/* Links */}
          {/* <Flex justify="space-between" w="full" fontSize="sm">
            <ChakraLink as={NextLink} href="/auth/creatempin" color="#1a3c8b">
              Create Account
            </ChakraLink>

            <ChakraLink as={NextLink} href="/auth/forgotmpin" color="#1a3c8b">
              Forgot MPIN
            </ChakraLink>
          </Flex> */}
        </VStack>

        {/* Error Message */}
        {error && (
          <Text color="red.500" mt={4} fontSize="sm">
            {error}
          </Text>
        )}
      </Box>
    </Flex>
  );
};

export default UsersLogin;
