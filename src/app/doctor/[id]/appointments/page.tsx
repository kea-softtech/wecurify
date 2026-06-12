"use client";
import { useHeader } from "@/src/component/ui/headercontext";
import MainNav from "@/src/component/ui/mainNav";
import Sidebar from "@/src/component/ui/sidebar";
import { ArrowLeftIcon } from "@chakra-ui/icons";
import { Box, Flex, Heading, Button, Select, Text } from "@chakra-ui/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AppointmentsPage() {
  const params = useParams();
  const doctorId = params?.id as string;
  const router = useRouter();
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "Appointments",
      actions: [
        {
          label: "Book Appointment",
          onClick: () => {
            router.push(`/doctor/${doctorId}/appointments/search-patient
`);
          },
        },
      ],
    });
  }, []);
  return (
    <>
      <Box>
        <Flex minH="100vh" direction="column">
          {/* <MainNav
        title="Appointments"
        rightContent={
          <Button
            colorScheme="app.primary"
            size="sm"
            border="1px solid white"
            borderRadius="md"
            px={6}
            fontWeight="semibold"
            _hover={{ bg: "blue.600" }}
            // onClick={() => router.push(`/doctor/${doctorId}/dashboard`)}
          >
            Book Appointment
          </Button>
        }
      /> */}
          <Flex flex="1">
            {/* <Sidebar doctorId={doctorId} /> */}
            <Box flex="1" p={6}>
              <Heading size="sm" mb={4}>
                ONGOING APPOINTMENTS
              </Heading>
              <Flex gap={6} mb={6}>
                <Select placeholder="Find Appointments by Clinic">
                  <option>Clinic A</option>
                  <option>Clinic B</option>
                </Select>
                <Select placeholder="Find Appointments by Doctor">
                  <option>Dr. Smith</option>
                  <option>Dr. Patel</option>
                </Select>
              </Flex>

              {/* Empty state */}
              <Text color="gray.500">Appointments are not Available</Text>
            </Box>
          </Flex>
        </Flex>
      </Box>
    </>
  );
}
