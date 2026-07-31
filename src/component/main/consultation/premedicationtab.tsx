"use client";

import {
  createPremedication,
  getPremedication,
  updatePremedication,
} from "@/src/app/api/consultationapi";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Textarea,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

interface PremedicationProps {
  onNext?: () => void;
  onSave?: (data: {
    preMedicationNote: string;
    investigationNote: string;
  }) => void;
  consultationId?: string;
}

export default function PremedicationTab({
  onNext,
  onSave,
  consultationId,
}: PremedicationProps) {
  const [preMedicationNote, setPreMedicationNote] = useState("");
  const [investigationNote, setInvestigationNote] = useState("");
  // const [premedicationId, setPremedicationId] = useState("");
 const [premedicationExists, setPremedicationExists] = useState(false);
  useEffect(() => {
    const fetchPremedication = async () => {
      if (!consultationId) return;

      try {
        // const res = await getPremedication(consultationId);

        // if (!res.data || res.data.length === 0) return;

        // const data = res.data[0];

        // //setPremedicationId(data.id);
        // setPreMedicationNote(data.premedicationNote ?? "");
        // setInvestigationNote(data.investigationNote ?? "");
        const res = await getPremedication(consultationId);

if (!res.data || res.data.length === 0) {
  setPremedicationExists(false);
  return;
}

const data = res.data[0];

setPremedicationExists(true);

setPreMedicationNote(data.premedicationNote ?? "");
setInvestigationNote(data.investigationNote ?? "");
      } catch (error) {
        console.log(error);
      }
    };

    fetchPremedication();
  }, [consultationId]);

  const handleSave = async () => {
    if (!consultationId) {
      alert("Consultation not found");
      return;
    }

    try {
      const payload = {
        consultationId,
        premedicationNote: preMedicationNote,
        investigationNote,
      };

      console.log("payload-------------",payload)
      // if (consultationId) {
      //   const updateres=await updatePremedication(consultationId, payload);
      //   console.log("updateres------",updateres);
      // } else {
      //   const createres=await createPremedication(payload);
      //   console.log("createres------",createres);
      // }
      if (premedicationExists) {
  await updatePremedication(consultationId, payload);
} else {
  await createPremedication(payload);
}

      console.log("Premedication saved successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to save premedication");
    }
  };

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      p={6}
    >
      <Flex gap={6}>
        {/* Premedication */}
        <FormControl flex={1}>
          <FormLabel fontWeight="500">Premedication Note</FormLabel>

          <Textarea
            placeholder="Premedication"
            value={preMedicationNote}
            onChange={(e) => setPreMedicationNote(e.target.value)}
            rows={6}
            resize="vertical"
          />
        </FormControl>

        {/* Investigation */}
        <FormControl flex={1}>
          <FormLabel fontWeight="500">Investigation Note</FormLabel>

          <Textarea
            placeholder="Investigation"
            value={investigationNote}
            onChange={(e) => setInvestigationNote(e.target.value)}
            rows={6}
            resize="vertical"
          />
        </FormControl>
      </Flex>

      <Flex justify="flex-end" mt={6} gap={3}>
        <Button colorScheme="blue" onClick={handleSave}>
          Save
        </Button>

        <Button variant="outline" colorScheme="blue" onClick={onNext}>
          Next
        </Button>
      </Flex>
    </Box>
  );
}
