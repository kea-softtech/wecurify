// "use client";

import AssistantForm from "@/src/component/assistant/AssistantForm";


// import {
//   Box,
//   Button,
//   Checkbox,
//   Flex,
//   FormControl,
//   FormErrorMessage,
//   FormLabel,
//   Input,
//   Stack,
//   Text,
// } from "@chakra-ui/react";
// import { useParams } from "next/navigation";
// import { ChangeEvent, FormEvent, useEffect, useState } from "react";

// import {
//   createAssistant,
//   CreateAssistant,
//   getAccessModule,
// } from "@/src/app/api/assistantapi";
// import { useHeader } from "@/src/component/ui/headercontext";

// interface AccessModule {
//   id: string;
//   moduleName: string;
// }

// interface Errors {
//   username?: string;
//   password?: string;
//   email?: string;
//   mobile?: string;
//   modules?: string;
// }

// export default function AddAssistant() {
//   const params = useParams();
//   const doctorId = params.id as string;

//   const { setHeader } = useHeader();

//   const [accessModule, setAccessModule] = useState<AccessModule[]>([]);
//   const [selectedModules, setSelectedModules] = useState<string[]>([]);
//   const [errors, setErrors] = useState<Errors>({});

//   const [loginData, setLoginData] = useState<CreateAssistant>({
//     doctorId: doctorId,
//     username: "",
//     password: "",
//     email: "",
//     mobile: "",
//     moduleIds: [],
//   });

//   useEffect(() => {
//     setHeader({
//       title: "Add Assistant",
//     });
//   }, []);

//   useEffect(() => {
//     const fetchAccessModules = async () => {
//       try {
//         const res = await getAccessModule();
//         setAccessModule(res.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchAccessModules();
//   }, []);

//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setLoginData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const changeSelectedModule = (module: AccessModule) => {
//     setSelectedModules((prev) => {
//       if (prev.includes(module.id)) {
//         return prev.filter((id) => id !== module.id);
//       }

//       return [...prev, module.id];
//     });
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const bodyData: CreateAssistant = {
//       doctorId: doctorId,
//       username: loginData.username,
//       password: loginData.password,
//       email: loginData.email,
//       mobile: loginData.mobile,
//       moduleIds: selectedModules,
//     };

//     try {
//       await createAssistant(bodyData);
//       console.log("Assistant created successfully");
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <Box maxW="1000px" mx="auto" p={8}>
//       <form onSubmit={handleSubmit}>
//         <Flex gap={10} align="flex-start" flexWrap="wrap">
//           <Stack flex={1} spacing={5} minW="300px">
//             <FormControl isInvalid={!!errors.username}>
//               <FormLabel>User Name *</FormLabel>
//               <Input
//                 name="username"
//                 value={loginData.username}
//                 onChange={handleChange}
//                 placeholder="Enter username"
//               />
//               <FormErrorMessage>{errors.username}</FormErrorMessage>
//             </FormControl>

//             <FormControl isInvalid={!!errors.password}>
//               <FormLabel>Password *</FormLabel>
//               <Input
//                 type="password"
//                 name="password"
//                 value={loginData.password}
//                 onChange={handleChange}
//                 placeholder="Enter password"
//               />
//               <FormErrorMessage>{errors.password}</FormErrorMessage>
//             </FormControl>

//             <FormControl isInvalid={!!errors.email}>
//               <FormLabel>Email</FormLabel>
//               <Input
//                 type="email"
//                 name="email"
//                 value={loginData.email}
//                 onChange={handleChange}
//                 placeholder="Enter email"
//               />
//               <FormErrorMessage>{errors.email}</FormErrorMessage>
//             </FormControl>

//             <FormControl isInvalid={!!errors.mobile}>
//               <FormLabel>Mobile Number *</FormLabel>
//               <Input
//                 name="mobile"
//                 maxLength={10}
//                 value={loginData.mobile}
//                 onChange={handleChange}
//                 placeholder="Enter mobile number"
//               />
//               <FormErrorMessage>{errors.mobile}</FormErrorMessage>
//             </FormControl>
//           </Stack>

//           <Box flex={1} minW="250px">
//             <Text fontWeight="bold" mb={4}>
//               Select Access *
//             </Text>

//             <Stack spacing={3}>
//               {accessModule.map((item) => (
//                 <Checkbox
//                   key={item.id}
//                   isChecked={selectedModules.includes(item.id)}
//                   onChange={() => changeSelectedModule(item)}
//                 >
//                   {item.moduleName}
//                 </Checkbox>
//               ))}
//             </Stack>

//             {errors.modules && (
//               <Text mt={2} color="red.500">
//                 {errors.modules}
//               </Text>
//             )}
//           </Box>
//         </Flex>

//         <Button mt={8} color="app.color" backgroundColor="app.primary" type="submit">
//           Save
//         </Button>
//       </form>
//     </Box>
//   );
// }"use client";


export default function AddAssistantPage() {
  return <AssistantForm mode="add" />;
}
