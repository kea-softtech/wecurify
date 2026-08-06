"use client";

import {
  getDocLabWorkWithFilters,
  getDoctorLaboratoryWork,
  getDoctorLabs,
  getLaboratoryWork,
} from "@/src/app/api/labworkapi";
import type {
  LaboratoryFilter,
  LaboratoryWorkList,
} from "@/src/component/interfaces/wecurify";
import LabDetailsModal from "@/src/component/labwork/LabDetailsModal";
import LaboratoryFilterForLab from "@/src/component/labwork/LabFilters";
import LaboratoryTable from "@/src/component/labwork/LabTable";
import { useHeader } from "@/src/component/ui/headercontext";
import { Box } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function LaboratoryWork() {
  const params = useParams();
  const doctorId = params.id as string;
  const [selectedLab, setSelectedLab] = useState("");
  const [startDate, setStartDate] = useState("");
  const [labs, setLabs] = useState<LaboratoryFilter[]>([]);
  const [endDate, setEndDate] = useState("");
  const [laboratoryWorks, setLaboratoryWork] = useState<LaboratoryWorkList[]>(
    [],
  );
  const [selectedWork, setSelectedWork] = useState<LaboratoryWorkList | null>(
    null,
  );
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "Laboratory Work",
    });
  }, []);

  useEffect(() => {
    const fetchLaboratoryWork = async () => {
      try {
        setLoading(true);
        const response = await getDoctorLaboratoryWork(doctorId);
        setLaboratoryWork(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    const getLabs = async () => {
      try {
        const res = await getDoctorLabs(doctorId);
        setLabs(res.data);
      } catch (err) {
        console.error("Error fetching labs:", err);
      }
    };

    if (doctorId) {
      fetchLaboratoryWork();
      getLabs();
    }
  }, [doctorId]);

  const handleApplyFilter = async () => {
    try {
      setLoading(true);
      const response = await getDocLabWorkWithFilters(doctorId, {
        labId: selectedLab,
        startDate,
        endDate,
      });
      // const labs = response.data.map((item: LaboratoryWorkList) => item.lab);
      setLaboratoryWork(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    console.log(laboratoryWorks);
  };

  const handleViewDetails = async (id: string) => {
    const response = await getLaboratoryWork(id);
    setSelectedWork(response.data);
    setIsOpen(true);
  };

  return (
    <Box p={5}>
      <LaboratoryFilterForLab
        labs={labs}
        selectedLab={selectedLab}
        setSelectedLab={setSelectedLab}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        onApply={handleApplyFilter}
        onExport={handleExport}
      />
      <LabDetailsModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        data={selectedWork}
      />
      <LaboratoryTable
        onViewDetails={handleViewDetails}
        laboratoryWork={laboratoryWorks}
        loading={loading}
      />
    </Box>
  );
}
