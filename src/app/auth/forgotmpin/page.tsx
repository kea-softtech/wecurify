"use client";

import {
  Box,
  Flex,
  Heading,
  Input,
  Text,
  VStack,
  Link as ChakraLink,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { useState, FormEvent } from "react";
import NextLink from "next/link";

export default function ForgotDrMpin() {
  const [mobile, setMobile] = useState<string>("");
  // const [loginData, setLoginData] = useState<any>([]);
  const [isError, setIsError] = useState<string | boolean>(false);
  // const [showOTP, setShowOTP] = useState<boolean>(false);
  const [message, setMessage] = useState<boolean>(false);

  const getOTPSection = async (e: FormEvent) => {
    e.preventDefault();

    if (mobile.length < 10) {
      setIsError("Mobile number must be 10 digits");
      // } else {
      //   try {
      //     // const response = await ForgetMpinLogin({ mobile });
      //     // if (response.data.isLoggedIn === true) {
      //     //   setIsError(false);
      //     //   setShowOTP(true);
      //     //   setMessage(true);
      //     //   alert(response.data.otp);
      //     // } else {
      //     //   setIsError("Entered mobile number is not registered");
      //     // }
      //     // setLoginData(response.data);
      //   } catch {
      //     setIsError("Something went wrong. Try again.");
      //   }
    }
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="blue.900"
      color="white"
      direction="column"
      p={6}
    >
      <Box
        as="form"
        onSubmit={getOTPSection}
        bg="white"
        color="black"
        p={8}
        rounded="md"
        shadow="lg"
        w="sm"
        textAlign="center"
      >
        <Heading size="md" mb={6}>
          Reset MPIN
        </Heading>

        <VStack spacing={4} align="stretch">
          <FormControl>
            <FormLabel>Mobile Number</FormLabel>
            <Input
              name="mobile"
              value={mobile}
              maxLength={10}
              type="tel"
              placeholder="Enter your mobile number"
              onChange={(e) => setMobile(e.target.value)}
            />
            {message && (
              <Text color="green.500" fontSize="sm" mt={2} textAlign="right">
                OTP is sent to the mobile number
              </Text>
            )}
          </FormControl>

          {/* {showOTP ? (
            <ShowLoginOtp loginData={loginData} />
          ) : (
            <Button type="submit" colorScheme="blue" w="full">
              Go
            </Button>
          )} */}
        </VStack>

        {isError && (
          <Text color="red.500" mt={4}>
            {isError}
          </Text>
        )}

        <Flex justify="flex-end" mt={4}>
          <ChakraLink as={NextLink} href="login" color="blue.500">
            Already have account
          </ChakraLink>
        </Flex>
      </Box>
    </Flex>
  );
}
