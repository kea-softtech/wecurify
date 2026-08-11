// "use client";

// import { insertClinic, updateClinic } from "@/src/app/api/clinicapi";

// import {
//   Box,
//   Button,
//   Checkbox,
//   CheckboxGroup,
//   Divider,
//   Flex,
//   FormControl,
//   FormLabel,
//   Heading,
//   IconButton,
//   Input,
//   SimpleGrid,
//   Stack,
//   Text,
//   useToast,
// } from "@chakra-ui/react";

// import { AddIcon, DeleteIcon } from "@chakra-ui/icons";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import { ClinicPayload, DAYS, Shift } from "../interfaces/wecurify";

// type Service = {
//   id: string;
//   name: string;
// };

// type ClinicFormProps = {
//   services: Service[];
//   initialData?: ClinicPayload;
//   mode?: "create" | "edit";
//   doctorId: string;
// };

// const defaultSchedules = DAYS.map((day) => ({
//   dayOfWeek: day,
//   shifts: [],
// }));

// const defaultForm: ClinicPayload = {
//   clinicName: "",
//   address: "",
//   clinicNumber: "",
//   accountNumber: "",
//   IFSCcode: "",
//   services: [],
//   schedules: defaultSchedules as unknown as ClinicPayload["schedules"],
//   doctorId: "",
// };

// export default function ClinicForm({
//   services,
//   initialData,
//   mode = "create",
//   doctorId,
// }: ClinicFormProps) {
//   const toast = useToast();
//   const router = useRouter();

//   const mergedSchedules = DAYS.map((day) => {
//     const existing = initialData?.schedules?.find((s) => s.dayOfWeek === day);

//     return (
//       existing || {
//         dayOfWeek: day,
//         shifts: [],
//       }
//     );
//   });

//   const [form, setForm] = useState<ClinicPayload>({
//     ...(initialData || defaultForm),
//     schedules: mergedSchedules,
//   });

//   const [selectedLogo, setSelectedLogo] = useState<File | null>(null);

//   const [logoPreview, setLogoPreview] = useState("");

//   const handleChange = (field: keyof ClinicPayload, value: any) => {
//     setForm((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const addShift = (dayIndex: number) => {
//     const updatedSchedules = [...form.schedules];

//     updatedSchedules[dayIndex].shifts.push({
//       shiftName: "",
//       startTime: "",
//       endTime: "",
//       slotDuration: 15,
//     });

//     setForm((prev) => ({
//       ...prev,
//       schedules: updatedSchedules,
//     }));
//   };

//   const updateShift = (
//     dayIndex: number,
//     shiftIndex: number,
//     field: keyof Shift,
//     value: string | number,
//   ) => {
//     const updatedSchedules = [...form.schedules];

//     updatedSchedules[dayIndex].shifts[shiftIndex] = {
//       ...updatedSchedules[dayIndex].shifts[shiftIndex],
//       [field]: value,
//     };

//     setForm((prev) => ({
//       ...prev,
//       schedules: updatedSchedules,
//     }));
//   };

//   const removeShift = (dayIndex: number, shiftIndex: number) => {
//     const updatedSchedules = [...form.schedules];

//     updatedSchedules[dayIndex].shifts = updatedSchedules[
//       dayIndex
//     ].shifts.filter((_, i) => i !== shiftIndex);

//     setForm((prev) => ({
//       ...prev,
//       schedules: updatedSchedules,
//     }));
//   };

//   const resetForm = () => {
//     setForm(defaultForm);

//     setSelectedLogo(null);

//     setLogoPreview("");
//   };

//   const handleSubmit = async () => {
//     if (!form.clinicName.trim()) {
//       toast({
//         title: "Clinic name is required",
//         status: "error",
//         position: "top-right",
//         duration: 3000,
//       });

//       return;
//     }

//     const filteredSchedules = form.schedules.filter(
//       (schedule) => schedule.shifts.length > 0,
//     );

//     const payload: ClinicPayload = {
//       ...form,
//       doctorId: doctorId,
//       schedules: filteredSchedules,
//     };

//     try {
//       if (mode === "edit") {
//         await updateClinic(payload);
//         router.push(
//           `/doctor/${doctorId}/clinic/${initialData?.id}/media-upload`,
//         );

//         toast({
//           title: "Clinic updated successfully",
//           status: "success",
//           position: "top-right",
//           duration: 3000,
//         });
//       } else {
//         const res = await insertClinic(payload);

//         toast({
//           title: "Clinic created successfully",
//           status: "success",
//           position: "top-right",
//           duration: 3000,
//         });
//         console.log(res);
//         router.push(`/doctor/${doctorId}/clinic/${res.data.id}/media-upload`);

//         resetForm();
//       }
//     } catch (error) {
//       console.error(error);

//       toast({
//         title: "Something went wrong",
//         status: "error",
//         position: "top-right",
//         duration: 3000,
//       });
//     }
//   };

//   return (
//     <Box
//       maxW="auto"
//       maxH="auto"
//       mx="auto"
//       p={6}
//       bg={"white"}
//       borderRadius={"md"}
//       m={4}
//     >
//       <Heading size="lg" mb={6}>
//         {mode === "edit" ? "Edit Clinic" : "Add Clinic"}
//       </Heading>

//       <Stack spacing={6}>
//         {/* CLINIC INFO */}

//         <Box borderWidth="1px" borderRadius="lg" p={5}>
//           <Stack spacing={5}>
//             <Heading size="md">Clinic Information</Heading>

//             <Flex
//               direction={{ base: "column", md: "row", lg: "row" }}
//               gap={8}
//               align="flex-start"
//             >
//               {/* LEFT SIDE */}

//               <Stack spacing={4} flex={1}>
//                 <FormControl isRequired>
//                   <FormLabel>Clinic Name</FormLabel>

//                   <Input
//                     value={form.clinicName}
//                     onChange={(e) => handleChange("clinicName", e.target.value)}
//                   />
//                 </FormControl>

//                 <FormControl>
//                   <FormLabel>Address</FormLabel>

//                   <Input
//                     value={form.address}
//                     onChange={(e) => handleChange("address", e.target.value)}
//                   />
//                 </FormControl>

//                 <FormControl>
//                   <FormLabel>Clinic Number</FormLabel>

//                   <Input
//                     value={form.clinicNumber}
//                     onChange={(e) =>
//                       handleChange("clinicNumber", e.target.value)
//                     }
//                   />
//                 </FormControl>
//               </Stack>

//               {/* RIGHT SIDE */}

//               <Box pt={2}>
//                 {/* <ClinicLogoUpload
//                   selectedLogo={selectedLogo}
//                   setSelectedLogo={setSelectedLogo}
//                   logoPreview={logoPreview}
//                   setLogoPreview={setLogoPreview}
//                 /> */}
//               </Box>
//             </Flex>

//             {/* BANK DETAILS */}

//             <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
//               <FormControl>
//                 <FormLabel>Account Number</FormLabel>

//                 <Input
//                   value={form.accountNumber}
//                   onChange={(e) =>
//                     handleChange("accountNumber", e.target.value)
//                   }
//                 />
//               </FormControl>

//               <FormControl>
//                 <FormLabel>IFSC Code</FormLabel>

//                 <Input
//                   value={form.IFSCcode}
//                   onChange={(e) => handleChange("IFSCcode", e.target.value)}
//                 />
//               </FormControl>
//             </SimpleGrid>
//           </Stack>
//         </Box>

//         {/* SERVICES */}

//         <Box borderWidth="1px" borderRadius="lg" p={5}>
//           <Stack spacing={4}>
//             <Heading size="md">Services</Heading>

//             <FormControl>
//               <FormLabel>Select Services</FormLabel>

//               <CheckboxGroup
//                 value={form.services}
//                 onChange={(val) =>
//                   setForm((prev) => ({
//                     ...prev,
//                     services: val as string[],
//                   }))
//                 }
//               >
//                 <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={3}>
//                   {Array.isArray(services) &&
//                     services.map((service) => (
//                       <Checkbox key={service.id} value={service.id}>
//                         {service.name}
//                       </Checkbox>
//                     ))}
//                 </SimpleGrid>
//               </CheckboxGroup>
//             </FormControl>
//           </Stack>
//         </Box>

//         {/* SCHEDULES */}

//         <Box borderWidth="1px" borderRadius="lg" p={5}>
//           <Stack spacing={6}>
//             <Heading size="md">Clinic Schedules</Heading>

//             {form.schedules.map((schedule, dayIndex) => (
//               <Box
//                 key={schedule.dayOfWeek}
//                 borderWidth="1px"
//                 borderRadius="md"
//                 p={4}
//               >
//                 <Stack spacing={4}>
//                   <Box>
//                     <Text fontWeight="bold" fontSize="lg">
//                       {schedule.dayOfWeek}
//                     </Text>

//                     <Divider mt={2} />
//                   </Box>

//                   {schedule.shifts.length === 0 && (
//                     <Text color="gray.500">No shifts added</Text>
//                   )}

//                   {schedule.shifts.map((shift, shiftIndex) => (
//                     <SimpleGrid
//                       key={shiftIndex}
//                       columns={{
//                         base: 1,
//                         md: 5,
//                       }}
//                       spacing={3}
//                     >
//                       <Input
//                         placeholder="Shift Name"
//                         value={shift.shiftName}
//                         onChange={(e) =>
//                           updateShift(
//                             dayIndex,
//                             shiftIndex,
//                             "shiftName",
//                             e.target.value,
//                           )
//                         }
//                       />

//                       <Input
//                         type="time"
//                         value={shift.startTime}
//                         onChange={(e) =>
//                           updateShift(
//                             dayIndex,
//                             shiftIndex,
//                             "startTime",
//                             e.target.value,
//                           )
//                         }
//                       />

//                       <Input
//                         type="time"
//                         value={shift.endTime}
//                         onChange={(e) =>
//                           updateShift(
//                             dayIndex,
//                             shiftIndex,
//                             "endTime",
//                             e.target.value,
//                           )
//                         }
//                       />

//                       <Input
//                         type="number"
//                         placeholder="Duration"
//                         value={shift.slotDuration}
//                         onChange={(e) =>
//                           updateShift(
//                             dayIndex,
//                             shiftIndex,
//                             "slotDuration",
//                             Number(e.target.value),
//                           )
//                         }
//                       />

//                       <IconButton
//                         aria-label="Delete Shift"
//                         icon={<DeleteIcon />}
//                         colorScheme="red"
//                         onClick={() => removeShift(dayIndex, shiftIndex)}
//                       />
//                     </SimpleGrid>
//                   ))}

//                   <Button
//                     size="sm"
//                     leftIcon={<AddIcon />}
//                     onClick={() => addShift(dayIndex)}
//                     alignSelf="flex-start"
//                   >
//                     Add Shift
//                   </Button>
//                 </Stack>
//               </Box>
//             ))}
//           </Stack>
//         </Box>

//         <Flex gap={4} mt={6}>
//           <Button colorScheme="blue" size="lg" onClick={handleSubmit}>
//             {mode === "edit" ? "Update Clinic" : "Create Clinic"}
//           </Button>

//           {/* <Button variant="outline" colorScheme="blue" size="lg">
//             Next Media Upload
//           </Button> */}
//         </Flex>
//       </Stack>
//     </Box>
//   );
// }
