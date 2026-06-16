"use client";

import { Flex, Grid, GridItem, Tooltip } from "@chakra-ui/react";
import Sidebar from "@/src/component/ui/sidebar";
import MainNav from "@/src/component/ui/mainNav";
import DashboardCalendar from "@/src/component/dashboard/calendar";
import DoctorProfileCard from "@/src/component/dashboard/profile";
import { EditIcon } from "@chakra-ui/icons";
import { useParams, useRouter } from "next/navigation";
import { useHeader } from "@/src/component/ui/headercontext";
import { useEffect } from "react";
import DoctorAppointmentCalendar from "@/src/component/main/appointment/appointmentcalendar";

export default function DashboardPage() {
  const router = useRouter();
  const params = useParams();
  const doctorId = params.id as string;
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "General Information",
      actions: [
        {
          label: "Edit Profile",
          onClick: () => {
            router.push(`/doctor/${doctorId}/edit`);
          },
        },
      ],
    });
  }, []);
  return (
    <Flex minH="100vh" direction="column">
      {/* <MainNav
        title="General Info"
        rightContent={
          <Tooltip
            backgroundColor="app.color"
            color="app.darkcolor"
            label="Edit profile"
            placement="left"
          >
            <Flex
              align="center"
              cursor="pointer"
              onClick={() => router.push(`/doctor/${doctorId}/edit`)}
            >
              <EditIcon boxSize={5} />
            </Flex>
          </Tooltip>
        }
      /> */}

      <Flex flex={1}>
        {/* <Sidebar  doctorId={doctorId}/> */}

        <Grid
          flex={1}
          p={4}
          templateColumns={{ base: "1fr", lg: "2fr 1fr" }}
          gap={4}
        >
          <GridItem>
            {/* <DashboardCalendar doctorId={doctorId} /> */}
            <DoctorAppointmentCalendar doctorId={doctorId} />
          </GridItem>

          <GridItem>
            <DoctorProfileCard doctorId={doctorId} />
          </GridItem>
        </Grid>
      </Flex>
    </Flex>
  );
}
