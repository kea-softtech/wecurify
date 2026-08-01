"use client";

import { TimeIcon } from "@chakra-ui/icons";
import { IconButton, Tooltip, useDisclosure, useToast } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getDocorClinics } from "@/src/app/api/clinicapi";
import {
  ClinicSchedule,
  deleteClinicSchedule,
  getClinicSchedules,
} from "@/src/app/api/scheduleapi";

import ManageClinicScheduleModal from "../main/clinic/ManageClinicScheduleModal";
import DataTable from "../ui/table";

export interface ClinicData {
  id: string;
  clinicName: string;
  address: string;
  clinicNumber: string;
}

interface Props {
  doctorId: string;
}

const ClinicList = ({ doctorId }: Props) => {
  const router = useRouter();
  const toast = useToast();

  const [data, setData] = useState<ClinicData[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedClinic, setSelectedClinic] = useState<ClinicData | null>(null);

  const [schedules, setSchedules] = useState<ClinicSchedule[]>([]);

  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        setLoading(true);

        const res = await getDocorClinics(doctorId);

        const clinics = res.data.map((clinic: ClinicData) => ({
          ...clinic,
          shortAddress:
            clinic.address.length > 40
              ? `${clinic.address.slice(0, 40)}...`
              : clinic.address,
        }));

        setData(clinics);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchClinics();
  }, [doctorId]);

  const loadSchedules = async (clinicId: string) => {
    try {
      const res = await getClinicSchedules(clinicId);

      setSchedules(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (scheduleId: string) => {
    try {
      await deleteClinicSchedule(scheduleId);

      toast({
        title: "Schedule deleted",
        status: "success",
      });

      if (selectedClinic) {
        loadSchedules(selectedClinic.id);
      }
    } catch (error) {
      console.error(error);

      toast({
        title: "Unable to delete schedule",
        status: "error",
      });
    }
  };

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
      key: "shortAddress",
      header: "Address",
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        title="Clinic List"
        loading={loading}
        // onView={handleView}
        onEdit={handleEdit}
        addButton={{
          label: "Add Clinic",
          onClick: handleAdd,
        }}
        extraActions={(row: ClinicData) => (
          <Tooltip label="Manage Schedule" fontSize="sm">
            <IconButton
              aria-label="Manage Schedule"
              icon={<TimeIcon />}
              size="sm"
              variant="ghost"
              _hover={{
                bg: "blue.500",
                color: "white",
              }}
              onClick={async () => {
                setSelectedClinic(row);

                await loadSchedules(row.id);

                onOpen();
              }}
            />
          </Tooltip>
        )}
      />

      {selectedClinic && (
        <ManageClinicScheduleModal
          isOpen={isOpen}
          onClose={onClose}
          clinicId={selectedClinic.id}
          schedules={schedules}
          onDelete={handleDelete}
          onRefresh={() => loadSchedules(selectedClinic.id)}
        />
      )}
    </>
  );
};

export default ClinicList;
