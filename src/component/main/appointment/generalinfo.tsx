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

  const handleSubmit = () => {
    console.log("Form Data:", form);
  };

  return (
    <Box maxW="4xl">
      <Heading size="md" mb={4}>
        Add Patient Information
      </Heading>

      <Grid templateColumns="repeat(2, 1fr)" gap={4}>
        {/* Age */}
        <GridItem>
          <Text mb={1}>Age *</Text>
          <Input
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
        <Button colorScheme="blue" onClick={handleSubmit}>
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default GeneralInfo;
