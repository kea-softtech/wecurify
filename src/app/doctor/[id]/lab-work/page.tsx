"use client";

import {
  deleteLaboratoryWork,
  getDoctorLaboratoryWork,
} from "@/src/app/api/labworkapi";
import { LaboratoryWork } from "@/src/component/interfaces/wecurify";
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
      // const workres = await getDoctorWork(docId);
      // const labres = await getDoctorLabs(docId);
      const master_res = await getDoctorLaboratoryWork(docId);
      // const formatData: LaboratoryWork[] = master_res.data.map(
      //   (lb: LaboratoryWork) => ({
      //     ...lb,
      //     workName: lb.workName,
      //     price: lb.price,
      //     clinicName: lb.clinic?.clinicName,
      //     labName: lb.lab?.labName,
      //     fullName: lb.patient?.fullName,
      //   }),
      // );
      setData(master_res.data);
      console.log(master_res);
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
  useEffect(() => {
    fetchLabwork();
  }, []);

  const labCol = [
    {
      key: "workName",
      header: "LAB WORK",
    },
    {
      key: "clinic",
      header: "CLINIC",
      render: (_, row) => row.clinic?.clinicName ?? "-",
    },
    {
      key: "patient",
      header: "PATIENT NAME",
      render: (_, row) => row.patient?.fullName ?? "-",
    },
    {
      key: "lab",
      header: "LAB NAME",
      render: (_, row) => row.lab?.labName ?? "-",
    },
    {
      key: "price",
      header: "PRICE",
    },
  ];

  return (
    <>
      <DataTable
        title={"Laboratory Work"}
        columns={labCol}
        data={data}
        addButton={{ label: "Add Lab work", onClick: onLabWorkOpen }}
        onDelete={(row) => handleDelete(row)}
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
      />
    </>
  );
}
