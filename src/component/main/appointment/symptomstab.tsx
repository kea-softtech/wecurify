"use client";

import {
  createConsultationSymptom,
  deleteConsultationSymptom,
  getConsultationSymptom,
} from "@/src/app/api/consultationapi";
import { getSymptom, insertSymptom } from "@/src/app/api/treatmentapi";
import { ConsultationSymptom } from "@/src/generated/prisma/client";
import { AddIcon, CloseIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Input,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import type { SymptomIB } from "../../interfaces/wecurify";

interface props {
  consultationId?: string;
}
const Symptoms = ({ consultationId }: props) => {
  console.log("---------in sysmptoms tab");
  console.log(consultationId);
  const [symptoms, setSymptoms] = useState<SymptomIB[]>([]);
  const [selected, setSelected] = useState("");
  const [customInputs, setCustomInputs] = useState<string[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomIB[]>([]);
  const [consultationSymptoms, setConsultationSymptoms] = useState<
    ConsultationSymptom[]
  >([]);

  const fetchConsultationSymptoms = async () => {
    if (!consultationId) return;
    const res = await getConsultationSymptom(consultationId);
    console.log("getConsultationSymptomres:", res.data);
    setConsultationSymptoms(res.data);

    setSelectedSymptoms(
      res.data.map((item: any) => ({
        id: item.symptoms.id,
        name: item.symptoms.name,
      })),
    );
  };

  useEffect(() => {
    if (consultationId) {
      fetchConsultationSymptoms();
    }
  }, [consultationId]);
  const fetchSymptoms = async () => {
    try {
      const res = await getSymptom();
      console.log("Symptoms:", res.data);
      setSymptoms(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSymptoms();
  }, []);

  const handleAddField = () => {
    setCustomInputs((prev) => [...prev, ""]);
  };

  const handleInputChange = (value: string, index: number) => {
    const updated = [...customInputs];
    updated[index] = value;
    setCustomInputs(updated);
  };

  const handleRemoveField = (index: number) => {
    setCustomInputs((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    try {
      const createdSymptoms = await Promise.all(
        customInputs
          .map((v) => v.trim())
          .filter(Boolean)
          .map(async (name) => {
            const res = await insertSymptom({ name });
            return res.data;
          }),
      );

      const allSelected = [...selectedSymptoms, ...createdSymptoms];

      for (const symptom of allSelected) {
        const exists = consultationSymptoms.some(
          (item) => item.symptomId === symptom.id,
        );

        if (!exists) {
          await createConsultationSymptom({
            consultationId: consultationId!,
            symptomId: symptom.id,
          });
        }
      }

      for (const item of consultationSymptoms) {
        const stillExists = allSelected.some(
          (symptom) => symptom.id === item.symptomId,
        );

        if (!stillExists) {
          await deleteConsultationSymptom(item.id);
        }
      }

      await fetchConsultationSymptoms();
      await fetchSymptoms();

      setCustomInputs([]);
      setSelected("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box>
      <Grid templateColumns="repeat(2,1fr)" gap={10}>
        <GridItem>
          <Text mb={2}>Choose Symptoms</Text>

          <HStack align="start" mb={4}>
            <Select
              placeholder="Choose Symptom"
              value={selected}
              onChange={(e) => {
                const symptom = symptoms.find((s) => s.id === e.target.value);

                if (!symptom?.id) return;

                setSelected(symptom.id);

                if (!selectedSymptoms.some((item) => item.id === symptom.id)) {
                  setSelectedSymptoms((prev) => [...prev, symptom]);
                }
              }}
            >
              {symptoms.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Select>

            <IconButton
              aria-label="Add"
              icon={<AddIcon />}
              colorScheme="blue"
              variant="ghost"
              onClick={handleAddField}
            />
          </HStack>

          <VStack align="stretch" spacing={3}>
            {customInputs.map((value, index) => (
              <HStack key={index}>
                <Input
                  placeholder="Enter Symptom"
                  value={value}
                  onChange={(e) => handleInputChange(e.target.value, index)}
                />

                <IconButton
                  aria-label="Remove"
                  icon={<CloseIcon />}
                  size="sm"
                  colorScheme="red"
                  variant="ghost"
                  onClick={() => handleRemoveField(index)}
                />
              </HStack>
            ))}
          </VStack>
        </GridItem>

        {/* RIGHT */}

        <GridItem>
          <Text fontWeight="bold" mb={3}>
            Selected Symptoms
          </Text>

          <VStack align="stretch" spacing={2}>
            {selectedSymptoms.map((item, index) => (
              <HStack
                key={index}
                justify="space-between"
                border="1px solid"
                borderColor="gray.200"
                p={2}
                borderRadius="md"
              >
                <Text>{item.name}</Text>

                <IconButton
                  aria-label="Delete"
                  icon={<CloseIcon />}
                  size="xs"
                  colorScheme="red"
                  variant="ghost"
                  onClick={() =>
                    setSelectedSymptoms((prev) =>
                      prev.filter((_, i) => i !== index),
                    )
                  }
                />
              </HStack>
            ))}
          </VStack>
        </GridItem>
      </Grid>

      <Box mt={6} display="flex" justifyContent="flex-end" gap={3}>
        <Button colorScheme="blue" onClick={handleSave}>
          Save Symptom
        </Button>

        <Button variant="outline">Next</Button>
      </Box>
    </Box>
  );
};

export default Symptoms;
