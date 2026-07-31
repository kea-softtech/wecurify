"use client";

import { getLabTest } from "@/src/app/api/treatmentapi";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  List,
  ListItem,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import {
  createConsultationTest,
  deleteConsultationTest,
  getConsultationTest,
} from "@/src/app/api/consultationapi";
import { ConsultationTest } from "@/src/generated/prisma/client";
import type { LabTestItem } from "../../interfaces/wecurify";

interface Props {
  doctorId: string;
  consultationId?: string;
}

const TestTab = ({ doctorId, consultationId }: Props) => {
  const [tests, setTests] = useState<LabTestItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedTests, setSelectedTests] = useState<LabTestItem[]>([]);
  const [selectedTest, setSelectedTest] = useState<LabTestItem | null>(null);
  const [consultationTests, setConsultationTests] = useState<
    ConsultationTest[]
  >([]);
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await getLabTest();
        setTests(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, [doctorId]);

  const fetchConsultationTests = async () => {
    if (!consultationId) return;

    try {
      const res = await getConsultationTest(consultationId);

      setConsultationTests(res.data);

      setSelectedTests(
        res.data.map((item: any) => ({
          ...item.test,
        })),
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (consultationId) {
      fetchConsultationTests();
    }
  }, [consultationId]);

  const filteredTests = useMemo(() => {
    return tests.filter((item) =>
      item.test_name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, tests]);

  const addTest = (test: LabTestItem) => {
    if (!selectedTests.find((t) => t.id === test.id)) {
      setSelectedTests((prev) => [...prev, test]);
    }
    setSearch("");
  };

  const removeTest = (id: string) => {
    setSelectedTests((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSave = async () => {
    if (!consultationId) return;

    try {
      for (const test of selectedTests) {
        const exists = consultationTests.some(
          (item) => item.testId === test.id,
        );

        if (!exists) {
          await createConsultationTest({
            consultationId,
            testId: test.id,
          });
        }
      }

      for (const item of consultationTests) {
        const stillExists = selectedTests.some(
          (test) => test.id === item.testId,
        );

        if (!stillExists) {
          await deleteConsultationTest(item.id);
        }
      }

      await fetchConsultationTests();

      alert("Saved successfully");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Box p={6} bg="white" rounded="md" shadow="sm">
      <Flex gap={10} align="flex-start">
        {/* Left Side */}

        <Box w="35%">
          <FormControl>
            <FormLabel fontWeight="600">Lab Tests</FormLabel>

            <Input
              placeholder="Choose Test Name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <Box
                mt={1}
                border="1px solid"
                borderColor="gray.200"
                rounded="md"
                maxH="350px"
                overflowY="auto"
              >
                <List spacing={0}>
                  {filteredTests.map((item) => (
                    <ListItem
                      key={item.id}
                      px={4}
                      py={3}
                      cursor="pointer"
                      _hover={{ bg: "gray.100" }}
                      onClick={() => addTest(item)}
                    >
                      <Text fontWeight="500">{item.test_name}</Text>
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </FormControl>
        </Box>

        {/* Right Side */}

        <Box flex={1}>
          <Text fontSize="lg" fontWeight="bold" mb={4}>
            List of Test
          </Text>

          <VStack spacing={3} align="stretch">
            {selectedTests.map((item) => (
              <Flex
                key={item.id}
                justify="space-between"
                align="center"
                border="1px solid"
                borderColor="gray.200"
                rounded="md"
                p={3}
              >
                <Box cursor="pointer" onClick={() => setSelectedTest(item)}>
                  <Text fontWeight="600">{item.test_name}</Text>
                  <Text fontSize="sm" color="gray.500">
                    ₹ {item.test_price}
                  </Text>
                </Box>

                <Button
                  size="sm"
                  colorScheme="red"
                  onClick={() => removeTest(item.id)}
                >
                  Remove
                </Button>
              </Flex>
            ))}
          </VStack>
        </Box>
      </Flex>

      {selectedTest && (
        <Box
          mt={8}
          border="1px solid"
          borderColor="gray.200"
          rounded="md"
          p={5}
        >
          <Text fontSize="xl" fontWeight="bold" mb={4}>
            {selectedTest.test_name}
          </Text>

          <Text>
            <b>Category:</b> {selectedTest.category}
          </Text>

          <Text>
            <b>Price:</b> ₹ {selectedTest.test_price}
          </Text>

          <Text>
            <b>Specimen:</b> {selectedTest.specimen_type}
          </Text>

          <Text mb={4}>
            <b>Method:</b> {selectedTest.test_method}
          </Text>

          <Box
            dangerouslySetInnerHTML={{
              __html: selectedTest.about_test,
            }}
          />
        </Box>
      )}

      <Flex justify="flex-end" mt={8} gap={4}>
        <Button colorScheme="blue" onClick={handleSave}>
          Save
        </Button>

        <Button variant="outline">Next</Button>
      </Flex>
    </Box>
  );
};

export default TestTab;
