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

export default function LoginPage() {
  const [mobile, setMobile] = useState("");
  const [mpin, setMpin] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (mobile !== "5555555555" || mpin !== "1234") {
      setError("You have entered invalid credentials.");
    } else {
      setError("");
      // TODO: redirect or call backend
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

        <VStack spacing={4} align="stretch">
          <FormControl>
            <FormLabel color="app.gray">Mobile Number</FormLabel>
            <Input
              placeholder="Phone Number (+XX)"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </FormControl>

          <FormControl>
            <FormLabel color="app.gray">Enter MPIN</FormLabel>
            <Input
              placeholder="Password"
              type="password"
              value={mpin}
              onChange={(e) => setMpin(e.target.value)}
            />
          </FormControl>

          <Button
            type="submit"
            bg="#1a3c8b"
            color="white"
            _hover={{ bg: "#16306d" }}
            w="full"
          >
            Login
          </Button>

          <Flex justify="space-between" w="full" fontSize="sm">
            <ChakraLink as={NextLink} href="auth/creatempin" color="#1a3c8b">
              Create Account
            </ChakraLink>
            <ChakraLink as={NextLink} href="auth/forgotmpin" color="#1a3c8b">
              Forget MPIN
            </ChakraLink>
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
