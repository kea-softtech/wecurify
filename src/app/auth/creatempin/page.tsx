// "use client";

// import {
//   Box,
//   Flex,
//   Heading,
//   Input,
//   Button,
//   Text,
//   VStack,
//   Link,
//   FormControl,
//   FormLabel,
// } from "@chakra-ui/react";
// import { useState, type FormEvent } from "react";
// import { useRouter } from "next/navigation";
// import { registerDoctor } from "@/src/app/api/doctorapi";

// export default function CreateMpinPage() {
//   const [mobile, setMobile] = useState<string>("");
//   const [mpin, setMpin] = useState<string>("");
//   const [confirmMpin, setConfirmMpin] = useState<string>("");
//   const [error, setError] = useState<string>("");
//   const router = useRouter();

//  const handleCreateMpin = async (e: FormEvent) => {
//   e.preventDefault();
//   try {
//     if (mobile.length !== 10) {
//       setError("Mobile number must be 10 digits.");
//       return;
//     }

//     if (mpin.length !== 6) {
//       setError("MPIN must be 6 digits.");
//       return;
//     }

//     if (mpin !== confirmMpin) {
//       setError("MPIN and Confirm MPIN do not match.");
//       return;
//     }

//     const res = await registerDoctor({ mobile, mpin });

//     console.log("Doctor registered successfully:", res);

//     alert("Doctor registered successfully!");

//     router.push(`/doctor/${res.doctor.id}/edit`);

//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (err: any) {
//     console.error(err);
//     setError(err.message || "Something went wrong");
//   }
// };
//   return (
//     <Flex
//       minH="100vh"
//       align="center"
//       justify="center"
//       bg="blue.900"
//       color="white"
//       direction="column"
//       p={6}
//     >
//       <Box
//         as="form"
//         onSubmit={handleCreateMpin}
//         bg="white"
//         color="black"
//         p={8}
//         rounded="md"
//         shadow="lg"
//         w="md"
//         textAlign="center"
//       >
//         <Heading as="h1" size="lg" mb={3} color="app.primary" textAlign="left">
//           Create Account
//         </Heading>

//         <VStack spacing={4} align="stretch">
//           <FormControl>
//             <FormLabel color="app.gray">Mobile Number</FormLabel>
//             <Input
//               placeholder="Enter your mobile number"
//               type="tel"
//               value={mobile}
//               maxLength={10}
//               onChange={(e) => setMobile(e.target.value)}
//             />
//           </FormControl>

//           <FormControl>
//             <FormLabel color="app.gray ">MPIN</FormLabel>
//             <Input
//               placeholder="Enter 6-digit MPIN"
//               type="password"
//               value={mpin}
//               maxLength={6}
//               onChange={(e) => setMpin(e.target.value)}
//             />
//           </FormControl>

//           <FormControl>
//             <FormLabel color="app.gray">Confirm MPIN</FormLabel>
//             <Input
//               placeholder="Re-enter MPIN"
//               type="password"
//               maxLength={6}
//               value={confirmMpin}
//               onChange={(e) => setConfirmMpin(e.target.value)}
//             />
//           </FormControl>

//           <Button
//             type="submit"
//             color="white"
//             backgroundColor="app.primary"
//             w="full"
//           >
//             Create MPIN
//           </Button>

//           <Flex justify="space-between" w="full" fontSize="sm">
//             <Link href="login" color="app.primary">
//               Already have account
//             </Link>
//           </Flex>
//         </VStack>

//         {error && (
//           <Text color="red.500" mt={4}>
//             {error}
//           </Text>
//         )}
//       </Box>
//     </Flex>
//   );
// }

import CreateMpinPage from "@/src/component/forms/creatempin";
import { Box } from "@chakra-ui/react";
import React from "react";

const CreatempinPage = () => {
  return (
    <>
      <Box bg={"blue.700"}>
        <CreateMpinPage role="doctor" />
      </Box>
    </>
  );
};

export default CreatempinPage;
