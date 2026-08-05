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
  const [laboratoryWork, setLaboratoryWork] = useState<LaboratoryWorkList[]>(
    [],
  );
  const [selectedWork, setSelectedWork] = useState<LaboratoryWorkList | null>(
    null,
  );
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLaboratoryWork = async () => {
      try {
        setLoading(true);
        const response = await getDoctorLaboratoryWork(doctorId);
        console.log("Laboratory work fetched successfully:", response.data);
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
        console.log("Labs fetched successfully:", res.data);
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

      console.log(response.data);

      const labs = response.data.map((item: LaboratoryWorkList) => item.lab);

      setLabs(labs);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    console.log(laboratoryWork);

    // Export logic later
  };

  const handleViewDetails = async (id: string) => {
    try {
      const response = await getLaboratoryWork(id);

      console.log("Lab work details:", response.data);

      setSelectedWork(response.data);
      setIsOpen(true);
    } catch (error) {
      console.log(error);
    }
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
        laboratoryWork={laboratoryWork}
        loading={loading}
      />
    </Box>
  );
}
