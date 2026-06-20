"use client";
import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  Input,
  Select,
  Textarea,
  Checkbox,
  Grid,
  GridItem,
  Box,
  Text,
  HStack,
  VStack,
  IconButton,
} from "@chakra-ui/react";
import { AddIcon, CloseIcon } from "@chakra-ui/icons";

interface props{
  isOpen:boolean;
  onClose:()=>void;
}
const defaultMedicine = {
  name: "",
  take: "",
  duration: "",
  mg: "",
  note: "",
  frequency: {
    morning: false,
    afternoon: false,
    evening: false,
    night: false,
  },
};

const MedicinesModal = ({ isOpen, onClose }: props) => {
  const [medicines, setMedicines] = useState([defaultMedicine]);

  // Add new medicine
  const addMedicine = () => {
    setMedicines([...medicines, defaultMedicine]);
  };

  // Remove
  const removeMedicine = (index: number) => {
    const updated = medicines.filter((_, i) => i !== index);
    setMedicines(updated);
  };

  // Update field
  const handleChange = (index: number, field: string, value: any) => {
    const updated = [...medicines];
    (updated[index] as any)[field] = value;
    setMedicines(updated);
  };

  // Frequency change
  const handleFrequency = (index: number, key: string, value: boolean) => {
    const updated = [...medicines];
    (updated[index].frequency as any)[key] = value;
    setMedicines(updated);
  };

  const handleSave = () => {
    console.log("Medicines:", medicines);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Medicines</ModalHeader>
        <ModalCloseButton />

        <ModalBody>
          <VStack spacing={6} align="stretch">
            {medicines.map((med, index) => (
              <Box key={index} borderWidth="1px" p={4} borderRadius="md">
                {/* REMOVE BUTTON */}
                {medicines.length > 1 && (
                  <HStack justify="flex-end">
                    <IconButton
                      aria-label="remove"
                      icon={<CloseIcon />}
                      size="sm"
                      onClick={() => removeMedicine(index)}
                    />
                  </HStack>
                )}

                <Grid templateColumns="1fr" gap={4}>
                  {/* Medicine Name */}
                  <GridItem>
                    <Text mb={1}>Medicine Name</Text>
                    <Select
                      placeholder="Medicine Name"
                      value={med.name}
                      onChange={(e) =>
                        handleChange(index, "name", e.target.value)
                      }
                    >
                      <option>Paracetamol</option>
                      <option>Ibuprofen</option>
                    </Select>
                  </GridItem>

                  {/* Take */}
                  <GridItem>
                    <Text mb={1}>Take</Text>
                    <Select
                      placeholder="Select"
                      value={med.take}
                      onChange={(e) =>
                        handleChange(index, "take", e.target.value)
                      }
                    >
                      <option value="before">Before Meal</option>
                      <option value="after">After Meal</option>
                    </Select>
                  </GridItem>

                  {/* Duration + Mg */}
                  <Grid templateColumns="1fr 1fr" gap={4}>
                    <GridItem>
                      <Text mb={1}>Duration</Text>
                      <Input
                        value={med.duration}
                        onChange={(e) =>
                          handleChange(index, "duration", e.target.value)
                        }
                      />
                    </GridItem>

                    <GridItem>
                      <Text mb={1}>Mg</Text>
                      <Input
                        value={med.mg}
                        onChange={(e) =>
                          handleChange(index, "mg", e.target.value)
                        }
                      />
                    </GridItem>
                  </Grid>

                  {/* Note */}
                  <GridItem>
                    <Text mb={1}>Note</Text>
                    <Textarea
                      placeholder="Optional"
                      value={med.note}
                      onChange={(e) =>
                        handleChange(index, "note", e.target.value)
                      }
                    />
                  </GridItem>

                  {/* Frequency */}
                  <GridItem>
                    <Text mb={2}>Frequency</Text>
                    <HStack spacing={4}>
                      <Checkbox
                        isChecked={med.frequency.morning}
                        onChange={(e) =>
                          handleFrequency(index, "morning", e.target.checked)
                        }
                      >
                        Morning
                      </Checkbox>

                      <Checkbox
                        isChecked={med.frequency.afternoon}
                        onChange={(e) =>
                          handleFrequency(index, "afternoon", e.target.checked)
                        }
                      >
                        Afternoon
                      </Checkbox>

                      <Checkbox
                        isChecked={med.frequency.evening}
                        onChange={(e) =>
                          handleFrequency(index, "evening", e.target.checked)
                        }
                      >
                        Evening
                      </Checkbox>

                      <Checkbox
                        isChecked={med.frequency.night}
                        onChange={(e) =>
                          handleFrequency(index, "night", e.target.checked)
                        }
                      >
                        Night
                      </Checkbox>
                    </HStack>
                  </GridItem>
                </Grid>
              </Box>
            ))}

            {/* ADD BUTTON */}
            <Button
              leftIcon={<AddIcon />}
              onClick={addMedicine}
              variant="outline"
            >
              Add Another Medicine
            </Button>

            {/* SAVE */}
            <Button colorScheme="blue" onClick={handleSave}>
              Save
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default MedicinesModal;
