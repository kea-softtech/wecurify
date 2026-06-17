"use client";

import React, { useEffect, useState } from "react";

import { IconButton, Tooltip, useDisclosure } from "@chakra-ui/react";

import { getDocorClinics } from "@/src/app/api/clinicapi";

import DataTable from "../ui/table";
import ClinicScheduleDrawer from "../ui/slotModal";
import { useRouter } from "next/navigation";
import { TimeIcon } from "@chakra-ui/icons";

export interface Slot {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

export interface Shift {
  id: string;
  shiftName: string;
  startTime: string;
  endTime: string;
  slots: Slot[];
}

export interface Schedule {
  id: string;
  dayOfWeek: string;
  shifts: Shift[];
}

export interface ClinicData {
  id: string;
  clinicName: string;
  address: string;
  clinicNumber: string;
  schedules: Schedule[];
}

interface props {
  doctorId: string;
}

const ClinicList = ({ doctorId }: props) => {
  const [data, setData] = useState<ClinicData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClinic, setSelectedClinic] = useState<ClinicData | null>(null);
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    const fetchAllClinics = async () => {
      try {
        setLoading(true);
        const res = await getDocorClinics(doctorId);
        setData(res.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllClinics();
  }, [doctorId]);
  
  const handleView = (clinic: ClinicData) => {
    setSelectedClinic(clinic);

    onOpen();
  };

  const handleEdit = (clinic: ClinicData) => {
    router.push(`/doctor/${doctorId}/clinic/${clinic.id}/edit`);
  };

  const handleAdd = () => {
    router.push(`/doctor/${doctorId}/clinic/add`);
  };
  const columns = [
    {
      key: "clinicName",
      header: "Clinic Name",
    },

    {
      key: "clinicNumber",
      header: "Clinic Number",
    },

    {
      key: "address",
      header: "Address",
    },
  ];

  const hadndleSchedule = (clinic: ClinicData) => {
    router.push(`/doctor/${doctorId}/clinic/${clinic.id}/edit/schedule`);
  };

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        title="Clinic Lists"
        onView={handleView}
        onEdit={handleEdit}
        loading={loading}
        addButton={{ label: "Add Clinic", onClick: handleAdd }}
        extraActions={(row: ClinicData) => (
          <>
            <Tooltip label="Manage Schedule" fontSize="sm">
              <IconButton
                aria-label="Manage Schedule"
                icon={<TimeIcon />}
                size="sm"
                variant="ghost"
                onClick={() => hadndleSchedule(row)}
                _hover={{
                  bg: "blue.400",
                  color: "white",
                }}
              />
            </Tooltip>
          </>
        )}
      />

      <ClinicScheduleDrawer
        isOpen={isOpen}
        onClose={onClose}
        clinic={selectedClinic}
      />
    </>
  );
};

export default ClinicList;
