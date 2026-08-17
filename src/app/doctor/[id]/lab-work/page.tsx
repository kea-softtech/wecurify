"use client";

import {
  deleteLaboratoryWork,
  getDoctorLaboratoryWork,
} from "@/src/app/api/labworkapi";
import {
  LaboratoryWork,
  type LaboratoryWorkList,
} from "@/src/component/interfaces/wecurify";
import LabDetailsModal from "@/src/component/labwork/LabDetailsModal";
import AddLabModal from "@/src/component/ui/addlabmodal";
import AddLabWorkModal from "@/src/component/ui/addlabwork";
import AddWorkModal from "@/src/component/ui/addwork";
import { useHeader } from "@/src/component/ui/headercontext";
import DataTable from "@/src/component/ui/table";

import { useDisclosure } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
export default function LabWorkPage() {
  const {
    isOpen: isWorkOpen,
    onOpen: onWorkOpen,
    onClose: onWorkClose,
  } = useDisclosure();
  const {
    isOpen: isViewOpen,
    onOpen: onViewOpen,
    onClose: onViewClose,
  } = useDisclosure();

  const {
    isOpen: isLabOpen,
    onOpen: onLabOpen,
    onClose: onLabClose,
  } = useDisclosure();
  const {
    isOpen: isLabWorkOpen,
    onOpen: onLabWorkOpen,
    onClose: onLabWorkClose,
  } = useDisclosure();

  const params = useParams();
  const docId = params.id as string;
  const { setHeader } = useHeader();
  const [data, setData] = useState<LaboratoryWork[]>([]);
  const [editLabWork, setEditLabWork] = useState<LaboratoryWork | null>(null);
  const [selectedLabWork, setSelectedLabWork] =
    useState<LaboratoryWorkList | null>(null);
  const openLabModal = () => onLabOpen();
  const openWorkModal = () => onWorkOpen();

  useEffect(() => {
    setHeader({
      title: "Labwork",
      actions: [
        {
          label: "Add Lab",
          onClick: openLabModal,
        },
        {
          label: "Add Work",
          onClick: openWorkModal,
        },
      ],
    });

    return () => setHeader({ title: "", actions: [] });
  }, []);

  const fetchLabwork = async () => {
    try {
      const master_res = await getDoctorLaboratoryWork(docId);
      setData(master_res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (lab: LaboratoryWork) => {
    try {
      await deleteLaboratoryWork(lab.id as string);
    } catch (error) {
      console.log(error);
    }
  };
  const handleEdit = (row: LaboratoryWork) => {
    setEditLabWork(row);
    onLabWorkOpen();
  };
  useEffect(() => {
    fetchLabwork();
  }, []);

  const labCol = [
    {
      key: "workName",
      header: "LAB WORK",
    },
    {
      key: "clinicName",
      header: "CLINIC",
      // render: (_, row) => row.clinic?.clinicName ?? "-",
    },
    {
      key: "fullName",
      header: "PATIENT NAME",
      // render: (_, row) => row.patient?.fullName ?? "-",
    },
    {
      key: "labName",
      header: "LAB NAME",
      // render: (_, row) => row.lab?.labName ?? "-",
    },
    {
      key: "price",
      header: "PRICE",
    },
  ];
  const handleView = (row: LaboratoryWork) => {
    setSelectedLabWork(row);
    onViewOpen();
  };
  return (
    <>
      <DataTable
        title={"Laboratory Work"}
        columns={labCol}
        data={data}
        addButton={{ label: "Add Lab work", onClick: onLabWorkOpen }}
        onDelete={(row) => handleDelete(row)}
        onEdit={handleEdit}
        onView={handleView}
      />
      <LabDetailsModal
        isOpen={isViewOpen}
        onClose={onViewClose}
        data={selectedLabWork}
      />
      <AddWorkModal
        isOpen={isWorkOpen}
        onClose={onWorkClose}
        doctorId={docId}
      />
      <AddLabModal isOpen={isLabOpen} onClose={onLabClose} doctorId={docId} />
      <AddLabWorkModal
        isOpen={isLabWorkOpen}
        onClose={onLabWorkClose}
        doctorId={docId}
        editData={editLabWork}
      />
    </>
  );
}
