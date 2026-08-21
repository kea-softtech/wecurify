"use client";

import { insertClinic, updateClinic } from "@/src/app/api/clinicapi";

import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Icon,
  Image,
  Input,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  SimpleGrid,
  Stack,
  Text,
  useToast,
} from "@chakra-ui/react";
import { FiUploadCloud } from "react-icons/fi";

import { uploadDocument } from "@/src/app/api/clinicapi";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ClinicPayload } from "../interfaces/wecurify";

type Service = {
  id: string;
  name: string;
};

type ClinicFormProps = {
  services: Service[];
  initialData?: ClinicPayload;
  mode?: "create" | "edit";
  doctorId: string;
};

const defaultForm: ClinicPayload = {
  clinicName: "",
  address: "",
  clinicNumber: "",
  accountNumber: "",
  IFSCcode: "",
  services: [],
  doctorId: "",
  clinicEmail: "",
};

export default function ClinicForm({
  services,
  initialData,
  mode = "create",
  doctorId,
}: ClinicFormProps) {
  const toast = useToast();
  const router = useRouter();

  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ClinicPayload>(initialData || defaultForm);

  const [logoPreview, setLogoPreview] = useState("");
  const [logoFileId, setLogoFileId] = useState("");
  const [selectedLogo, setSelectedLogo] = useState<File | null>(null);
  useEffect(() => {
    if (!initialData) return;

    setForm(initialData);

    const logo = initialData.documents?.find((doc) => doc.docType === "LOGO");

    if (logo) {
      setLogoPreview(logo.fileUrl);
      setLogoFileId(logo.fileId);
    }
  }, [initialData]);

  const handleChange = (field: keyof ClinicPayload, value: any) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleSubmit = async () => {
    if (!form.clinicName.trim()) {
      toast({
        title: "Clinic Name is required",
        status: "error",
      });
      return;
    }

    try {
      const payload: ClinicPayload = {
        ...form,
        doctorId,
      };

      if (mode === "edit") {
        await updateClinic(payload);

        toast({
          title: "Clinic Updated",
          status: "success",
        });

        router.refresh();
        return;
      }

      const res = await insertClinic(payload);

      const clinicId = res.data.id;

      if (selectedLogo) {
        await uploadDocument({
          file: selectedLogo,
          folder: "/wecurify/CLINIC",
          entityType: "CLINIC",
          entityId: clinicId,
          docType: "LOGO",
        });
      }

      toast({
        title: "Clinic Created",
        status: "success",
      });

      router.push(`/doctor/${doctorId}/clinic/${clinicId}/media-upload`);
    } catch (err) {
      toast({
        title: "Something went wrong",
        status: "error",
      });
    }
  };
  const handleBack = () => {
    window.history.back();
  };
  return (
    <Box maxW="1100px" mx="auto" py={6} px={6}>
      <Button colorScheme="blue" onClick={handleBack}>
        Back
      </Button>
      <Stack mb={8} spacing={2}>
        <Heading size="lg">
          {mode === "edit" ? "Edit Clinic" : "Add Clinic"}
        </Heading>

        <Text color="gray.500">Fill clinic information below.</Text>
      </Stack>
      <Box
        bg="white"
        rounded="2xl"
        boxShadow="lg"
        border="1px solid"
        borderColor="gray.100"
        p={8}
      >
        <Flex
          direction={{
            base: "column",
            lg: "row",
          }}
          gap={10}
          align="start"
        >
          <Box
            w={{
              base: "100%",
              lg: "250px",
            }}
          >
            <FormLabel>Clinic Logo</FormLabel>

            <Box
              border="2px dashed"
              borderColor="gray.300"
              rounded="xl"
              p={8}
              textAlign="center"
              cursor="pointer"
              transition=".3s"
              _hover={{
                borderColor: "blue.400",
                bg: "gray.50",
              }}
              onClick={() => fileRef.current?.click()}
            >
              <input
                hidden
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (!file) return;

                  setSelectedLogo(file);
                  setLogoPreview(URL.createObjectURL(file));
                }}
              />

              {logoPreview ? (
                <Image
                  src={logoPreview}
                  boxSize="120px"
                  mx="auto"
                  rounded="full"
                  objectFit="cover"
                />
              ) : (
                <>
                  <Icon as={FiUploadCloud} boxSize={10} color="blue.500" />

                  <Text mt={3} fontWeight="medium">
                    Upload Logo
                  </Text>

                  <Text fontSize="sm" color="gray.500">
                    PNG JPG JPEG
                  </Text>
                </>
              )}
            </Box>
          </Box>
          <Box flex={1}>
            <SimpleGrid
              columns={{
                base: 1,
                md: 2,
              }}
              spacing={6}
            >
              <FormControl isRequired>
                <FormLabel>Clinic Name</FormLabel>

                <Input
                  size="lg"
                  placeholder="Enter Clinic Name"
                  value={form.clinicName}
                  onChange={(e) => handleChange("clinicName", e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Clinic Number</FormLabel>

                <Input
                  size="lg"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.clinicNumber}
                  onChange={(e) => handleChange("clinicNumber", e.target.value)}
                />
              </FormControl>
              <FormControl
                gridColumn={{
                  md: "span 2",
                }}
              >
                <FormLabel>Clinic Address</FormLabel>

                <Input
                  size="lg"
                  placeholder="Enter Clinic Address"
                  value={form.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                />
                <FormLabel>Clinic Email</FormLabel>

                <Input
                  size="lg"
                  placeholder="Enter mail"
                  value={form.clinicEmail}
                  onChange={(e) => handleChange("clinicEmail", e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Account Number</FormLabel>

                <Input
                  size="lg"
                  placeholder="Account Number"
                  value={form.accountNumber}
                  onChange={(e) =>
                    handleChange("accountNumber", e.target.value)
                  }
                />
              </FormControl>
              <FormControl>
                <FormLabel>IFSC Code</FormLabel>

                <Input
                  size="lg"
                  placeholder="IFSC Code"
                  value={form.IFSCcode}
                  onChange={(e) => handleChange("IFSCcode", e.target.value)}
                />
              </FormControl>
            </SimpleGrid>
          </Box>
        </Flex>
        {/* SERVICES */}

        <Box
          mt={10}
          border="1px solid"
          borderColor="gray.200"
          borderRadius="2xl"
          p={8}
        >
          <Stack spacing={6}>
            <Box>
              <Heading size="md">Clinic Services</Heading>

              <Text mt={1} color="gray.500" fontSize="sm">
                Select the services provided by your clinic.
              </Text>
            </Box>

            <FormControl>
              <FormLabel>Clinic Services</FormLabel>

              <Menu closeOnSelect={false}>
                <MenuButton
                  as={Button}
                  rightIcon={<ChevronDownIcon />}
                  width="100%"
                  textAlign="left"
                  justifyContent="space-between"
                  variant="outline"
                  size="lg"
                  borderRadius="xl"
                  fontWeight="normal"
                >
                  {form.services.length
                    ? `${form.services.length} Service(s) Selected`
                    : "Select Services"}
                </MenuButton>

                <MenuList maxH="250px" overflowY="auto">
                  {services.map((service) => (
                    <MenuItem
                      key={service.id}
                      closeOnSelect={false}
                      onClick={() => {
                        const exists = form.services.includes(service.id);

                        setForm((prev) => ({
                          ...prev,
                          services: exists
                            ? prev.services.filter((id) => id !== service.id)
                            : [...prev.services, service.id],
                        }));
                      }}
                    >
                      <Checkbox
                        isChecked={form.services.includes(service.id)}
                        pointerEvents="none"
                        mr={3}
                      >
                        {service.name}
                      </Checkbox>
                    </MenuItem>
                  ))}
                </MenuList>
              </Menu>
            </FormControl>
          </Stack>
          <Flex justify="flex-end" gap={4} mt={10}>
            <Button
              variant="outline"
              size="lg"
              borderRadius="xl"
              onClick={() => router.back()}
            >
              Cancel
            </Button>

            <Button
              colorScheme="blue"
              size="lg"
              px={10}
              borderRadius="xl"
              onClick={handleSubmit}
            >
              {mode === "edit" ? "Update Clinic" : "Create Clinic"}
            </Button>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
}
