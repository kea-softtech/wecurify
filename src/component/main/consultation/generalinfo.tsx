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
import { updateAppointmentStatus } from "@/src/app/api/clinicapi";
import { getPatientdetails } from "@/src/app/api/patientApi";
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
  const pId = searchParams.get("pId") ?? "";

  useEffect(() => {
    const fetchGeneralInfo = async () => {
      if (!appointmentId || !pId) return;
      try {
        // Fetch patient details
        const patientRes = await getPatientdetails(pId);
        const patient = patientRes.data;

        // Calculate age if needed
        const age =
          patient.age ??
          new Date().getFullYear() - new Date(patient.birthdate).getFullYear();

        const height = Number(patient.height);
        const weight = Number(patient.weight);

        const bmi =
          height && weight
            ? Number((weight / Math.pow(height / 100, 2)).toFixed(2))
            : 0;

        // Set patient values first
        setForm((prev) => ({
          ...prev,
          age: String(age),
          weight: String(weight),
          height: String(height),
          bmi,
        }));

        // Fetch general info
        const res = await getGeneralInfo(appointmentId);

        if (res.data && res.data.length > 0) {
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
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchGeneralInfo();
  }, [appointmentId, pId]);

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
    setLoading(true);

    try {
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

      let isSuccess = false;

      if (generalInfoId) {
        const updates = await updateGeneralInfo(generalInfoId, payload);
        isSuccess = true;
      } else {
        // Create
        const res = await createGeneralInfo(payload);

        if (res?.data?.id) {
          setGeneralInfoId(res.data.id);
          isSuccess = true;
        }
      }

      if (isSuccess) {
        const res = await updateAppointmentStatus("IN_PROGRESS", appointmentId);

        toast({
          title: "Success",
          description: generalInfoId
            ? "General information updated successfully."
            : "General information saved successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        await updateAppointmentStatus("INCOMPLETE", appointmentId);

        toast({
          title: "Error",
          description: "Failed to save general information.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error(error);

      await updateAppointmentStatus("INCOMPLETE", appointmentId);

      toast({
        title: "Error",
        description: "Failed to save general information.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {
    const weight = parseFloat(form.weight);
    const height = parseFloat(form.height);

    if (!weight || !height) return;

    const bmi = weight / Math.pow(height / 100, 2);

    setForm((prev) => ({
      ...prev,
      bmi: Number(bmi.toFixed(2)),
    }));
  }, [form.weight, form.height]);

  return (
    <Box maxW="4xl">
      <Heading size="md" mb={4}>
         Patient Information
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
        {/* <GridItem>
          <Button colorScheme="blue" onClick={computeBMI} w="full">
            Compute BMI
          </Button>
        </GridItem> */}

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
