"use client";

import {
  Box,
  Flex,
  Heading,
  Input,
  Button,
  Text,
  VStack,
  Link,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { registerDoctor } from "@/src/app/api/doctorapi";
import { createPatientMpin } from "@/src/app/api/patientApi";

type Role = "doctor" | "patient";

interface CreateMpinPageProps {
  role: Role;
}

export default function CreateMpinPage({ role }: CreateMpinPageProps) {
  const [mobile, setMobile] = useState<string>("");
  const [mpin, setMpin] = useState<string>("");
  const [confirmMpin, setConfirmMpin] = useState<string>("");
  const [error, setError] = useState<string>("");

  const router = useRouter();

  const handleCreateMpin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");

      if (mobile.length !== 10) {
        setError("Mobile number must be 10 digits.");
        return;
      }

      if (mpin.length !== 6) {
        setError("MPIN must be 6 digits.");
        return;
      }

      if (mpin !== confirmMpin) {
        setError("MPIN and Confirm MPIN do not match.");
        return;
      }

      let res;

      if (role === "doctor") {
        res = await registerDoctor({ mobile, mpin });

        alert("Doctor registered successfully!");

        router.push(`/doctor/${res.doctor.id}/edit`);
      } else {
        res = await createPatientMpin({ mobile, mpin });

        alert("Patient registered successfully!");

        router.push(`/doctor/patient/${res.patient._id}/register`);
      }

      console.log("Registration successful:", res);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="gray.50"
      color="white"
      direction="column"
      p={6}
    >
      <Box
        as="form"
        onSubmit={handleCreateMpin}
        bg="white"
        color="black"
        p={8}
        rounded="md"
        shadow="lg"
        w="md"
        textAlign="center"
      >
        <Heading as="h1" size="lg" mb={3} color="app.primary" textAlign="left">
          Create {role === "doctor" ? "Doctor" : "Patient"} Account
        </Heading>

        <VStack spacing={4} align="stretch">
          <FormControl>
            <FormLabel color="app.gray">Mobile Number</FormLabel>

            <Input
              placeholder="Enter your mobile number"
              type="tel"
              value={mobile}
              maxLength={10}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
            />
          </FormControl>

          <FormControl>
            <FormLabel color="app.gray">MPIN</FormLabel>

            <Input
              placeholder="Enter 6-digit MPIN"
              type="password"
              value={mpin}
              maxLength={6}
              onChange={(e) => setMpin(e.target.value.replace(/\D/g, ""))}
            />
          </FormControl>

          <FormControl>
            <FormLabel color="app.gray">Confirm MPIN</FormLabel>

            <Input
              placeholder="Re-enter MPIN"
              type="password"
              maxLength={6}
              value={confirmMpin}
              onChange={(e) =>
                setConfirmMpin(e.target.value.replace(/\D/g, ""))
              }
            />
          </FormControl>

          <Button
            type="submit"
            color="white"
            backgroundColor="app.primary"
            w="full"
          >
            Create MPIN
          </Button>

          <Flex justify="space-between" w="full" fontSize="sm">
            <Link
              href={role === "doctor" ? "/doctor/login" : "/patient/login"}
              color="app.primary"
            >
              Already have account
            </Link>
          </Flex>
        </VStack>

        {error && (
          <Text color="red.500" mt={4}>
            {error}
          </Text>
        )}
      </Box>
    </Flex>
  );
}
