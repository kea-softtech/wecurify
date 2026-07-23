"use client";

import {
  Table,
  TableContainer,
  Thead,
  Tbody,
  Tr,
  Th,
} from "@chakra-ui/react";
import { ReactNode } from "react";

interface AppTableProps {
  headers: string[];
  children: ReactNode;
}

export default function AppTable({
  headers,
  children,
}: AppTableProps) {
  return (
    <TableContainer
      bg="white"
      borderRadius="lg"
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.200"
    >
      <Table variant="simple">
        <Thead bg="gray.50">
          <Tr>
            {headers.map((header) => (
              <Th key={header}>{header}</Th>
            ))}
          </Tr>
        </Thead>

        <Tbody>{children}</Tbody>
      </Table>
    </TableContainer>
  );
}