// app/login/page.tsx
"use client";

import {
  Box,
  Flex,
  Heading,
  Input,
  Button,
  Text,
  VStack,
  FormControl,
  FormLabel,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { useState, FormEvent } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { loginDoctor } from "@/src/app/api/doctorapi";
import { loginPatient } from "@/src/app/api/patientApi";

type Role = "doctor" | "patient";

interface LoginProp {
  role?: Role;
  doctorId?: string;
}

type DoctorLoginResponse = {
  doctor: {
    id: string;
  };
};

export default function LoginPage({ role, doctorId }: LoginProp) {
  const [mobile, setMobile] = useState("");
  const [mpin, setMpin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      // Mobile validation
      if (mobile.length !== 10) {
        setError("Mobile number must be 10 digits");
        return;
      }

      // MPIN validation
      if (mpin.length !== 6) {
        setError("MPIN must be 6 digits");
        return;
      }

      if (role === "patient") {
        const res = await loginPatient({ mobile, mpin, role });
        router.push(
          `/doctor/${doctorId}/appointments/${res.patient.id}/patient-profile`,
        );
      }
      // Login API
      const res: DoctorLoginResponse = await loginDoctor({
        mobile,
        mpin,
      });

      console.log("LOGIN SUCCESS =====>", res);

      // Redirect to dashboard
      router.push(`/doctor/${res.doctor.id}/dashboard`);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("LOGIN ERROR =====>", error);

      setError(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Flex
      direction="column"
      minH="100vh"
      bg="blue.900"
      align="center"
      justify="center"
      p={6}
    >
      <Box
        as="form"
        onSubmit={handleLogin}
        bg="white"
        color="black"
        p={8}
        rounded="md"
        shadow="lg"
        w="md"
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
            loadingText="Logging in..."
          >
            Login
          </Button>

          {/* Links */}
          <Flex justify="space-between" w="full" fontSize="sm">
            <ChakraLink as={NextLink} href="/auth/creatempin" color="#1a3c8b">
              Create Account
            </ChakraLink>

            <ChakraLink as={NextLink} href="/auth/forgotmpin" color="#1a3c8b">
              Forgot MPIN
            </ChakraLink>
          </Flex>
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
}
