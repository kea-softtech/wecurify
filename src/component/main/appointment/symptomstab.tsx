"use client";
import React, { useState } from "react";
import {
  Box,
  Grid,
  GridItem,
  Select,
  Input,
  Button,
  Text,
  IconButton,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { AddIcon, CloseIcon } from "@chakra-ui/icons";

const Symptoms = () => {
  const [selected, setSelected] = useState("");
  const [customInputs, setCustomInputs] = useState<string[]>([]);
  const [symptomsList, setSymptomsList] = useState<string[]>([
    "Vomiting",
    "Tick Bite",
    "Toe Pain",
  ]);

  // Add custom input field
  const handleAddField = () => {
    setCustomInputs([...customInputs, ""]);
  };

  // Update custom input
  const handleInputChange = (value: string, index: number) => {
    const updated = [...customInputs];
    updated[index] = value;
    setCustomInputs(updated);
  };

  // Remove custom input
  const handleRemoveField = (index: number) => {
    const updated = customInputs.filter((_, i) => i !== index);
    setCustomInputs(updated);
  };

  // Save symptoms
  const handleSave = () => {
    const newSymptoms = [
      ...(selected ? [selected] : []),
      ...customInputs.filter((s) => s.trim() !== ""),
    ];

    setSymptomsList([...symptomsList, ...newSymptoms]);
    setSelected("");
    setCustomInputs([]);
  };

  return (
    <>
      <Box>
        <Grid templateColumns="repeat(2, 1fr)" gap={10}>
          {/* LEFT SIDE */}
          <GridItem>
            <Text mb={2}>Choose Symptoms</Text>

            <HStack align="center" mb={4}>
              <Select
                placeholder="Choose a Symptoms"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
              >
                <option value="Fever">Fever</option>
                <option value="Cold">Cold</option>
                <option value="Headache">Headache</option>
              </Select>

              <IconButton
                aria-label="add"
                icon={<AddIcon />}
                onClick={handleAddField}
                colorScheme="blue"
                variant="ghost"
              />
            </HStack>

            {/* Dynamic Inputs (Shown after + click) */}
            <VStack spacing={3} align="stretch">
              {customInputs.map((val, index) => (
                <HStack key={index}>
                  <Input
                    placeholder="Enter your symptoms"
                    value={val}
                    onChange={(e) => handleInputChange(e.target.value, index)}
                  />
                  <IconButton
                    aria-label="remove"
                    icon={<CloseIcon />}
                    size="sm"
                    colorScheme="blue"
                    variant="ghost"
                    onClick={() => handleRemoveField(index)}
                  />
                </HStack>
              ))}
            </VStack>
          </GridItem>

          {/* RIGHT SIDE */}
          {/* <GridItem>
          <Text fontWeight="semibold" mb={2}>
            List of Symptoms
          </Text>

          <VStack align="start" spacing={1}>
            {symptomsList.map((symptom, i) => (
              <Text key={i}>{symptom}</Text>
            ))}
          </VStack>
        </GridItem> */}
        </Grid>

        {/* ACTIONS */}
        <Box mt={6} display="flex" justifyContent="flex-end" gap={3}>
          <Button colorScheme="blue" onClick={handleSave}>
            Save Symptom
          </Button>
          <Button variant="outline">Next</Button>
        </Box>
      </Box>
    </>
  );
};

export default Symptoms;
