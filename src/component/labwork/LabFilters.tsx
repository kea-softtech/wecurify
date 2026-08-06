"use client";

import {
  Button,
  HStack,
  IconButton,
  Input,
  Select,
  Tooltip,
} from "@chakra-ui/react";
import { FiDownload } from "react-icons/fi";

interface Lab {
  id: string;
  labName: string;
}

interface Props {
  labs: Lab[];
  selectedLab: string;
  setSelectedLab: (value: string) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  endDate: string;
  setEndDate: (value: string) => void;
  onApply: () => void;
  onExport: () => void;
}
export default function LaboratoryFilterForLab({
  labs,
  selectedLab,
  setSelectedLab,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onExport,
  onApply,
}: Props) {
  return (
    <HStack spacing={4} mb={5} flexWrap="wrap">
      <Select
        placeholder="Select Lab"
        value={selectedLab}
        onChange={(e) => setSelectedLab(e.target.value)}
        maxW="250px"
      >
        {labs.map((lab) => (
          <option key={lab.id} value={lab.id}>
            {lab.labName}
          </option>
        ))}
      </Select>
      <Input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        maxW="180px"
      />
      <Input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
        maxW="180px"
      />
      <Button color="app.color" backgroundColor="app.primary" onClick={onApply}>
        Apply Filter
      </Button>
      <Tooltip label="Export CSV" hasArrow>
        <IconButton
          aria-label="Export CSV"
          icon={<FiDownload size={20} />}
          color="app.primary"
          onClick={onExport}
        />
      </Tooltip>
    </HStack>
  );
}
