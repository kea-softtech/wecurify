"use client";

import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";

import {
  createAssistant,
  CreateAssistant,
  getAccessModule,
  getAssistantById,
  updateAssistant,
} from "@/src/app/api/assistantapi";

import { useHeader } from "@/src/component/ui/headercontext";

interface AccessModule {
  id: string;
  moduleName: string;
}

interface Errors {
  username?: string;
  password?: string;
  email?: string;
  mobile?: string;
  modules?: string;
}

interface Props {
  mode: "add" | "edit";
  assistantId?: string;
}

export default function AssistantForm({ mode, assistantId }: Props) {
  const params = useParams();
  const router = useRouter();

  const doctorId = params.id as string;
  const { setHeader } = useHeader();

  const [accessModule, setAccessModule] = useState<AccessModule[]>([]);
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const [loginData, setLoginData] = useState<CreateAssistant>({
    doctorId,
    username: "",
    password: "",
    email: "",
    mobile: "",
    moduleIds: [],
  });

  useEffect(() => {
    setHeader({
      title: mode === "add" ? "Add Assistant" : "Edit Assistant",
      actions: [],
    });
  }, [mode]);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const res = await getAccessModule();
        setAccessModule(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchAssistant = async () => {
      try {
        if (!assistantId) return;
        const res = await getAssistantById(assistantId);
        const assistant = res.data;
        setLoginData({
          doctorId,
          username: assistant.username,
          password: "",
          email: assistant.email,
          mobile: assistant.mobile,
          moduleIds: assistant.moduleIds || [],
        });

        setSelectedModules(assistant.moduleIds || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchModules();

    if (mode === "edit") {
      fetchAssistant();
    }
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const changeSelectedModule = (module: AccessModule) => {
    setSelectedModules((prev) => {
      if (prev.includes(module.id)) {
        return prev.filter((id) => id !== module.id);
      }

      return [...prev, module.id];
    });

    setErrors((prev) => ({
      ...prev,
      modules: "",
    }));
  };

  const validate = () => {
    const newErrors: Errors = {};

    if (!loginData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (mode === "add" && !loginData.password.trim()) {
      newErrors.password = "Password is required";
    }

    if (!loginData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    }

    if (selectedModules.length === 0) {
      newErrors.modules = "Please select at least one module";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    const body: CreateAssistant = {
      doctorId,
      username: loginData.username,
      password: loginData.password,
      email: loginData.email,
      mobile: loginData.mobile,
      moduleIds: selectedModules,
    };
    try {
      if (mode === "add") {
        await createAssistant(body);
        alert("Assistant created successfully");
      } else {
        if (!assistantId) return;
        await updateAssistant(assistantId, body);
        alert("Assistant updated successfully");
      }

      router.back();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box maxW="1000px" mx="auto" p={8}>
      <form onSubmit={handleSubmit}>
        <Flex gap={10} align="flex-start" flexWrap="wrap">
          <Stack flex={1} spacing={5} minW="300px">
            <FormControl isInvalid={!!errors.username}>
              <FormLabel>User Name *</FormLabel>
              <Input
                name="username"
                value={loginData.username}
                onChange={handleChange}
                placeholder="Enter username"
              />
              <FormErrorMessage>{errors.username}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.password}>
              <FormLabel>Password {mode === "add" ? "*" : ""}</FormLabel>
              <Input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleChange}
                placeholder={
                  mode === "add"
                    ? "Enter password"
                    : "Leave blank to keep existing password"
                }
              />
              <FormErrorMessage>{errors.password}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.email}>
              <FormLabel>Email</FormLabel>
              <Input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
              <FormErrorMessage>{errors.email}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.mobile}>
              <FormLabel>Mobile Number *</FormLabel>
              <Input
                name="mobile"
                maxLength={10}
                value={loginData.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />
              <FormErrorMessage>{errors.mobile}</FormErrorMessage>
            </FormControl>
          </Stack>

          <Box flex={1} minW="250px">
            <Text fontWeight="bold" mb={4}>
              Select Access *
            </Text>

            <Stack spacing={3}>
              {accessModule.map((module) => (
                <Checkbox
                  key={module.id}
                  isChecked={selectedModules.includes(module.id)}
                  onChange={() => changeSelectedModule(module)}
                >
                  {module.moduleName}
                </Checkbox>
              ))}
            </Stack>

            {errors.modules && (
              <Text mt={2} color="red.500">
                {errors.modules}
              </Text>
            )}
          </Box>
        </Flex>

        <Flex mt={8} gap={4}>
          <Button
            type="submit"
            backgroundColor="app.primary"
            color="app.color"
            isLoading={loading}
            loadingText={mode === "add" ? "Saving..." : "Updating..."}
          >
            {mode === "add" ? "Save" : "Update"}
          </Button>

          <Button variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </Flex>
      </form>
    </Box>
  );
}
