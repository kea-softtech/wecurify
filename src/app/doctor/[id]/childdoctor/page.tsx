"use client";

<<<<<<< HEAD
import { useHeader } from "@/src/component/ui/headercontext";
=======
>>>>>>> 6515a7e (Initial import)
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
  useToast,
} from "@chakra-ui/react";
<<<<<<< HEAD
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
=======
import { useParams } from "next/navigation";
import { useState } from "react";
>>>>>>> 6515a7e (Initial import)

export default function ChildDoctorPage() {
  const params = useParams();
  const toast = useToast();
<<<<<<< HEAD
  const parentDoctorId = params.id as string;
=======

  const parentDoctorId = params.id as string;

>>>>>>> 6515a7e (Initial import)
  const [mobile, setMobile] = useState("");
  const [mpin, setMpin] = useState("");
  const [confirmMpin, setConfirmMpin] = useState("");
  const [showMpin, setShowMpin] = useState(false);
  const [showConfirmMpin, setShowConfirmMpin] = useState(false);
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
  const router = useRouter();

  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "Add Doctor",
    });
  }, []);
=======
>>>>>>> 6515a7e (Initial import)

  const handleCreateDoctor = async () => {
    if (mpin !== confirmMpin) {
      toast({
        title: "MPIN and Confirm MPIN do not match",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          mpin,
          parentDoctorId,
        }),
      });

      const data = await res.json();
<<<<<<< HEAD
=======

>>>>>>> 6515a7e (Initial import)
      if (!res.ok) {
        toast({
          title: data.error || "Failed to create doctor",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
        return;
      }

      toast({
        title: "Doctor created successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
<<<<<<< HEAD
      router.push(
        `/doctor/${parentDoctorId}/childdoctor/${data.doctor.id}/adddetails`,
      );
      setMobile("");
      setMpin("");
      setConfirmMpin("");
    } catch {
=======

      setMobile("");
      setMpin("");
      setConfirmMpin("");
    } catch (error) {
      console.error(error);

>>>>>>> 6515a7e (Initial import)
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
    <Box
      maxW="420px"
      mx="auto"
      mt={10}
      p={6}
      borderWidth="1px"
      borderRadius="lg"
      boxShadow="md"
      bg="white"
    >
      <Stack spacing={5}>
        <Heading size="md" textAlign="center">
<<<<<<< HEAD
          Add Doctor
=======
          Add Child Doctor
>>>>>>> 6515a7e (Initial import)
        </Heading>

        <FormControl isRequired>
          <FormLabel>Mobile Number</FormLabel>
          <Input
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Enter mobile number"
            maxLength={10}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>MPIN</FormLabel>

          <InputGroup>
            <Input
              type={showMpin ? "text" : "password"}
              value={mpin}
              onChange={(e) => setMpin(e.target.value)}
              placeholder="Enter MPIN"
<<<<<<< HEAD
              maxLength={6}
=======
>>>>>>> 6515a7e (Initial import)
            />

            <InputRightElement>
              <IconButton
                aria-label={showMpin ? "Hide MPIN" : "Show MPIN"}
                icon={showMpin ? <ViewOffIcon /> : <ViewIcon />}
                variant="ghost"
                size="sm"
                onClick={() => setShowMpin(!showMpin)}
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Confirm MPIN</FormLabel>

          <InputGroup>
            <Input
              type={showConfirmMpin ? "text" : "password"}
              value={confirmMpin}
              onChange={(e) => setConfirmMpin(e.target.value)}
              placeholder="Confirm MPIN"
<<<<<<< HEAD
              maxLength={6}
=======
>>>>>>> 6515a7e (Initial import)
            />

            <InputRightElement>
              <IconButton
                aria-label={
                  showConfirmMpin ? "Hide Confirm MPIN" : "Show Confirm MPIN"
                }
                icon={showConfirmMpin ? <ViewOffIcon /> : <ViewIcon />}
                variant="ghost"
                size="sm"
                onClick={() => setShowConfirmMpin(!showConfirmMpin)}
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>

        <Button
          colorScheme="blue"
          onClick={handleCreateDoctor}
          isLoading={loading}
          loadingText="Creating"
        >
          Create Doctor
        </Button>
      </Stack>
    </Box>
  );
}
