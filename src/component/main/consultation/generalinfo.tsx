"use client";
import React, { useState } from "react";
import {
  Box,
  Grid,
  GridItem,
  Input,
  Button,
  Textarea,
  Text,
  Heading,
} from "@chakra-ui/react";
import {
  createGeneralInfo,
  getGeneralInfo,
  updateGeneralInfo,
} from "@/src/app/api/consultationapi";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useToast } from "@chakra-ui/react";
const GeneralInfo = () => {
  const [form, setForm] = useState({
    age: "",
    bloodPressure: "",
    temperature: "",
    pulse: "",
    weight: "",
    height: "",
    bmi: 0,
    problem: "",
  });

  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const toast = useToast();
  const [generalInfoId, setGeneralInfoId] = useState("");

  const appointmentId = searchParams.get("aptId") ?? "";

  useEffect(() => {
    const fetchGeneralInfo = async () => {
      if (!appointmentId) return;

      try {
        const res = await getGeneralInfo(appointmentId);

        if (!res.data || res.data.length === 0) return;

        const info = res.data[0];

        setGeneralInfoId(info.id);

        setForm({
          age: String(info.age),
          bloodPressure: info.bp,
          temperature: String(info.temp),
          pulse: String(info.pulse),
          weight: String(info.weight),
          height: String(info.height),
          bmi: Number(info.bmi),
          problem: info.problem,
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchGeneralInfo();
  }, [appointmentId]);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const computeBMI = () => {
    const weight = parseFloat(form.weight);
    const heightCm = parseFloat(form.height);

    if (!weight || !heightCm) return;

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);

    setForm({ ...form, bmi: Number(bmi.toFixed(2)) });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        age: Number(form.age),
        temp: Number(form.temperature),
        bp: form.bloodPressure,
        pulse: Number(form.pulse),
        weight: Number(form.weight),
        height: Number(form.height),
        bmi: form.bmi,
        problem: form.problem,
        appointmentId,
      };

      if (generalInfoId) {
        await updateGeneralInfo(generalInfoId, payload);

        toast({
          title: "Success",
          description: "General information updated successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        const res = await createGeneralInfo(payload);

        setGeneralInfoId(res.data.id);

        toast({
          title: "Success",
          description: "General information saved successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error(error);

      toast({
        title: "Error",
        description: "Failed to save patient information.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box maxW="4xl">
      <Heading size="md" mb={4}>
        Add Patient Information
      </Heading>

      <Grid templateColumns="repeat(2, 1fr)" gap={4}>
        {/* Age */}
        <GridItem>
          <Text mb={1}>Age</Text>
          <Input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
          />
        </GridItem>

        {/* BP */}
        <GridItem>
          <Text mb={1}>Blood Pressure</Text>
          <Input
            name="bloodPressure"
            value={form.bloodPressure}
            onChange={handleChange}
            placeholder="Blood Pressure"
          />
        </GridItem>

        {/* Temperature */}
        <GridItem>
          <Text mb={1}>Temperature</Text>
          <Input
            type="number"
            name="temperature"
            value={form.temperature}
            onChange={handleChange}
            placeholder="Temperature"
          />
        </GridItem>

        {/* Pulse */}
        <GridItem>
          <Text mb={1}>Pulse</Text>
          <Input
            type="number"
            name="pulse"
            value={form.pulse}
            onChange={handleChange}
            placeholder="Pulse"
          />
        </GridItem>

        {/* Weight */}
        <GridItem>
          <Text mb={1}>Weight (kg) *</Text>
          <Input
            type="number"
            name="weight"
            value={form.weight}
            onChange={handleChange}
            placeholder="Weight"
          />
        </GridItem>

        {/* Height */}
        <GridItem>
          <Text mb={1}>Height (cm) *</Text>
          <Input
            type="number"
            name="height"
            value={form.height}
            onChange={handleChange}
            placeholder="Height"
          />
        </GridItem>

        {/* BMI Button */}
        <GridItem>
          <Button colorScheme="blue" onClick={computeBMI} w="full">
            Compute BMI
          </Button>
        </GridItem>

        {/* BMI Value */}
        <GridItem>
          <Input value={form.bmi} isReadOnly bg="gray.100" />
        </GridItem>

        {/* Problem */}
        <GridItem colSpan={2}>
          <Text mb={1}>Problem</Text>
          <Textarea
            name="problem"
            value={form.problem}
            onChange={handleChange}
            placeholder="Problem"
            h="120px"
          />
        </GridItem>
      </Grid>

      {/* Save */}
      <Box mt={6} display="flex" justifyContent="flex-end">
        <Button colorScheme="blue" onClick={handleSubmit} isLoading={loading}>
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default GeneralInfo;
