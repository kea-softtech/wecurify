"use client";

import {
  Button,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Select,
  Text,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { Select as ChakraSelect } from "chakra-react-select";
import { useEffect, useState } from "react";

import {
  ClinicPayload,
  Laboratory,
  LaboratoryWork,
  PatientPayload,
  Work,
} from "../interfaces/wecurify";

import { getAllClinics } from "@/src/app/api/clinicapi";

import {
  getAllLabs,
  getAllWork,
  insertLaboratoryWork,
  updateLaboratoryWork,
} from "@/src/app/api/labworkapi";
import { getAllPatients } from "@/src/app/api/patientApi";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  doctorId: string;
  editData?: LaboratoryWork | null;
};

export default function AddLabWorkModal({
  isOpen,
  onClose,
  doctorId,
  editData,
}: Props) {
  const toast = useToast();

  const [labs, setLabs] = useState<Laboratory[]>([]);
  const [clinics, setClinics] = useState<ClinicPayload[]>([]);
  const [patients, setPatients] = useState<PatientPayload[]>([]);
  const [works, setWork] = useState<Work[]>([]);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<LaboratoryWork>({
    workName: "",
    workId: "",
    labId: "",
    price: "",
    contact: "",
    patientId: "",
    clinicId: "",
    toothNumber: [],
    givenDate: new Date(),
    receivedDate: new Date(),
    comment: "",
    doctorId: doctorId,
  });

  const toothOptions = Array.from({ length: 4 }, (_, q) =>
    Array.from({ length: 8 }, (_, t) => ({
      label: `${q + 1},${t + 1}`,
      value: `${q + 1},${t + 1}`,
    })),
  ).flat();

  useEffect(() => {
    if (editData) {
      console.log(editData);
    }
  }, [editData]);
  useEffect(() => {
    if (!editData) return;

    setFormData({
      workName: editData.workName,
      workId: editData.workId,
      labId: editData.labId,
      price: editData.price,
      contact: editData.contact,
      patientId: editData.patientId,
      clinicId: editData.clinicId,
      toothNumber: editData.toothNumber,
      givenDate: new Date(editData.givenDate),
      receivedDate: new Date(editData.receivedDate),
      comment: editData.comment ?? "",
      doctorId,
    });
  }, [editData]);
  const fetchData = async () => {
    try {
      setLoading(true);

      const [labRes, clinicRes, workRes, patientRes] = await Promise.all([
        getAllLabs(),
        getAllClinics(),
        getAllWork(),
        getAllPatients(),
      ]);
      setLabs(labRes.data);
      setClinics(clinicRes.data);
      setWork(workRes.data);
      setPatients(patientRes.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "givenDate" || name === "receivedDate"
          ? new Date(value)
          : value,
    }));
  };
  const formatDateForInput = (date: Date) => {
    return new Date(date).toISOString().split("T")[0];
  };
  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (editData?.id) {
        // UPDATE
        await updateLaboratoryWork(editData.id, formData);

        toast({
          title: "Lab work updated successfully",
          status: "success",
          position: "top-right",
          duration: 3000,
        });
      } else {
        // ADD
        await insertLaboratoryWork(formData);

        toast({
          title: "Lab work added successfully",
          status: "success",
          position: "top-right",
          duration: 3000,
        });
      }

      onClose();
    } catch (error) {
      console.log(error);

      toast({
        title: editData?.id
          ? "Failed to update lab work"
          : "Failed to add lab work",
        status: "error",
        position: "top-right",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };
  const handleWorkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const workId = e.target.value;

    const selectedWork = works.find((work) => work.id === workId);
    setFormData((prev) => ({
      ...prev,
      workId,
      price: selectedWork ? String(selectedWork.workPrice) : "",
    }));
  };
  const handleLabChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const labId = e.target.value;
    const selectedLab = labs.find((lab) => lab.id === labId);
    setFormData((prev) => ({
      ...prev,
      labId,
      contact: selectedLab?.labContact || "",
    }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="xl">
      <ModalOverlay bg="blackAlpha.600" />

      <ModalContent borderRadius="4px" overflow="hidden">
        {/* Header */}

        <ModalHeader
          bg="gray.50"
          borderBottom="1px solid"
          borderColor="gray.200"
          fontSize="20px"
          fontWeight="600"
          color="gray.700"
          py={4}
        >
          {editData?.id ? "Update Lab Work" : "Add Lab Work"}
        </ModalHeader>

        <ModalCloseButton mt={2} />

        <ModalBody py={5}>
          <VStack spacing={4} align="stretch">
            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              {/* Work Name */}
              <GridItem>
                <FormControl isRequired>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Work Name
                  </FormLabel>

                  <Input
                    name="workName"
                    value={formData.workName}
                    onChange={handleChange}
                    placeholder="Name"
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  />
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl isRequired>
                  <FormLabel>Tooth Number</FormLabel>
                  <ChakraSelect
                    isMulti
                    options={toothOptions}
                    placeholder="Select Tooth"
                    value={toothOptions.filter((option) =>
                      formData.toothNumber.includes(option.value),
                    )}
                    onChange={(selected) =>
                      setFormData((prev) => ({
                        ...prev,
                        toothNumber: selected.map((item) => item.value),
                      }))
                    }
                  />
                </FormControl>
              </GridItem>
              {/* Work Type */}

              <GridItem>
                <FormControl isRequired>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Work Type
                  </FormLabel>

                  <Select
                    name="workId"
                    value={formData.workId}
                    onChange={handleWorkChange}
                    placeholder="Work type"
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  >
                    {works.map((work) => (
                      <option key={work.id} value={work.id}>
                        {work.workType}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </GridItem>

              {/* Lab */}

              <GridItem>
                <FormControl isRequired>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Lab Name
                  </FormLabel>

                  <Select
                    name="labId"
                    value={formData.labId}
                    onChange={handleLabChange}
                    placeholder="Lab Name"
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  >
                    {labs.map((lab) => (
                      <option key={lab.id} value={lab.id}>
                        {lab.labName}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </GridItem>

              {/* Price */}

              <GridItem>
                <FormControl>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Price
                  </FormLabel>

                  <Input
                    name="price"
                    value={formData.price}
                    readOnly
                    // onChange={handleChange}
                    placeholder="Price"
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  />
                </FormControl>
              </GridItem>

              {/* Contact */}

              <GridItem>
                <FormControl>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Contact
                  </FormLabel>

                  <Input
                    name="contact"
                    value={formData.contact}
                    readOnly
                    // onChange={handleChange}
                    placeholder="Contact"
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  />
                </FormControl>
              </GridItem>

              {/* Patient */}

              <GridItem>
                <FormControl isRequired>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Patient Name
                  </FormLabel>
                  <Select
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    placeholder="Select Patient Name"
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </GridItem>

              {/* Clinic */}

              <GridItem>
                <FormControl isRequired>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Clinic List
                  </FormLabel>

                  <Select
                    name="clinicId"
                    value={formData.clinicId}
                    onChange={handleChange}
                    placeholder="Clinic Name"
                    borderColor="gray.300 
                    "
                    focusBorderColor="blue.400"
                  >
                    {clinics.map((clinic) => (
                      <option key={clinic.id} value={clinic.id}>
                        {clinic.clinicName}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </GridItem>
              {/* Given Date */}
              <GridItem>
                <FormControl>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Given Date
                  </FormLabel>

                  <Input
                    name="givenDate"
                    type="date"
                    value={formatDateForInput(formData.givenDate)}
                    onChange={handleChange}
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  />
                </FormControl>
              </GridItem>

              {/* Received Date */}

              <GridItem>
                <FormControl>
                  <FormLabel fontSize="13px" fontWeight="600">
                    Received Date
                  </FormLabel>

                  <Input
                    name="receivedDate"
                    type="date"
                    value={formatDateForInput(formData.receivedDate)}
                    onChange={handleChange}
                    borderColor="gray.300"
                    focusBorderColor="blue.400"
                  />
                </FormControl>
              </GridItem>
            </Grid>

            {/* Comment */}

            <FormControl mt={1}>
              <FormLabel fontSize="13px" fontWeight="600">
                Comment
              </FormLabel>

              <Textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                placeholder="Optional"
                rows={5}
                resize="none"
                borderColor="gray.300"
                focusBorderColor="blue.400"
              />
            </FormControl>

            {/* Upload */}

            <FormControl>
              <FormLabel fontSize="13px" fontWeight="600">
                Upload Your Documents
              </FormLabel>

              <Input
                type="file"
                p={1}
                multiple
                border="1px solid"
                borderColor="gray.300"
              />

              <Text fontSize="12px" mt={2} color="gray.500">
                You can only upload a maximum of 2 files.
              </Text>
            </FormControl>

            {/* Submit */}
            <Button
              colorScheme="blue"
              alignSelf="center"
              px={10}
              mt={2}
              onClick={handleSubmit}
              isLoading={loading}
            >
              {editData?.id ? "Update" : "Save"}
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
