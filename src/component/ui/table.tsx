"use client";

import { AddIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Table as ChakraTable,
  Flex,
  HStack,
  IconButton,
  Spinner,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tooltip,
  Tr,
  useColorModeValue,
  useMediaQuery,
  VStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { FaMoneyCheck } from "react-icons/fa";
import { MdDelete, MdEdit, MdVisibility } from "react-icons/md";

interface Column {
  key: string;
  header: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  title: string;
  columns: Column[];
  data: any[];
  loading?: boolean;
  addButton?:
    | { label: string; onClick: () => void }
    | { label: string; onClick: () => void }[];
  onView?: (row: any) => void;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  onAdd?: (row: any) => void;
  onExpense?: (row: any) => void;
  extraActions?: (row: any) => React.ReactNode;
  onRowClick?: (row: any) => void;
}

const DataTable = ({
  columns,
  data,
  title,
  onView,
  onEdit,
  onDelete,
  onAdd,
  onExpense,
  addButton,
  extraActions,
  onRowClick,
  loading,
}: DataTableProps) => {
  const router = useRouter();

  const bg = useColorModeValue("white", "gray.700");
  const rowHoverBg = useColorModeValue("gray.100", "gray.700");
  const cardBg = useColorModeValue("gray.50", "gray.800");
  const textColor = useColorModeValue("gray.700", "gray.200");

  const [isSmallScreen] = useMediaQuery("(max-width: 992px)");
  return (
    <Box
      bg={bg}
      p={{ base: 3, md: 4, lg: 6 }}
      borderRadius="lg"
      boxShadow="md"
      overflowX="auto"
    >
      {/* Title and Add Button */}
      <Flex
        justify="space-between"
        align={{ base: "start", sm: "center" }}
        direction={{ base: "column", sm: "row" }}
        gap={{ base: 3, md: 0 }}
        mb={4}
      >
        {title && (
          <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold">
            {title}
          </Text>
        )}
        {Array.isArray(addButton) ? (
          <HStack spacing={2} wrap="wrap">
            {addButton.map((btn, idx) => (
              <Button
                key={idx}
                onClick={btn.onClick}
                colorScheme="blue"
                size={{ base: "sm", md: "md" }}
              >
                {btn.label}
              </Button>
            ))}
          </HStack>
        ) : addButton ? (
          <Button
            onClick={addButton.onClick}
            backgroundColor="app.primary"
            color="app.color"
            size={{ base: "sm", md: "md" }}
          >
            {addButton.label}
          </Button>
        ) : null}
      </Flex>

      {isSmallScreen ? (
        <VStack spacing={4} align="stretch">
          {data.map((row, index) => (
            <Box
              key={index}
              p={{ base: 3, md: 4 }}
              borderWidth="1px"
              borderRadius="md"
              bg={cardBg}
              boxShadow="sm"
            >
              <VStack align="start" spacing={2}>
                {columns.map((col) => (
                  <Box key={col.key} w="full">
                    <Text
                      fontWeight="bold"
                      color={textColor}
                      fontSize={{ base: "sm", md: "md" }}
                    >
                      {col.header}
                    </Text>
                    <Text fontSize={{ base: "sm", md: "md" }}>
                      {col.render
                        ? col.render(row[col.key], row)
                        : row[col.key]}
                    </Text>
                  </Box>
                ))}

                {/* Action Buttons */}
                {(onView || onEdit || onDelete || onAdd || onExpense) && (
                  <HStack spacing={2} pt={2} flexWrap="wrap">
                    {onView && (
                      <Tooltip label="View" fontSize="sm">
                        <IconButton
                          aria-label="View"
                          icon={<MdVisibility />}
                          size="sm"
                          onClick={() => onView(row)}
                          variant="ghost"
                          _hover={{ bg: "blue.400", color: "white" }}
                        />
                      </Tooltip>
                    )}
                    {onEdit && (
                      <Tooltip label="Edit" fontSize="sm">
                        <IconButton
                          aria-label="Edit"
                          icon={<MdEdit />}
                          size="sm"
                          onClick={() => onEdit(row)}
                          variant="ghost"
                          _hover={{ bg: "blue.400", color: "white" }}
                        />
                      </Tooltip>
                    )}
                    {onDelete && (
                      <Tooltip label="Delete" fontSize="sm">
                        <IconButton
                          aria-label="Delete"
                          icon={<MdDelete />}
                          size="sm"
                          onClick={() => onDelete(row)}
                          variant="ghost"
                          _hover={{ bg: "red.400", color: "white" }}
                        />
                      </Tooltip>
                    )}
                    {onAdd && (
                      <Tooltip label="Add Branch" fontSize="sm">
                        <IconButton
                          aria-label="Add Branch"
                          icon={<AddIcon />}
                          size="sm"
                          onClick={() =>
                            router.push(
                              `/addbranch/add/${row.id || row.companyId}`,
                            )
                          }
                          variant="ghost"
                          _hover={{ bg: "blue.400", color: "white" }}
                        />
                      </Tooltip>
                    )}
                    {onExpense && (
                      <Tooltip label="Add Expenses" fontSize="sm">
                        <IconButton
                          aria-label="Add Expenses"
                          icon={<FaMoneyCheck />}
                          size="sm"
                          onClick={() => onExpense(row)}
                          variant="ghost"
                          _hover={{ bg: "blue.400", color: "white" }}
                        />
                      </Tooltip>
                    )}
                    {extraActions && extraActions(row)}
                  </HStack>
                )}
              </VStack>
            </Box>
          ))}
        </VStack>
      ) : (
        // -------------------- DESKTOP VIEW --------------------
        <TableContainer overflowX="auto">
          <ChakraTable variant="striped" colorScheme="gray" size="sm">
            <Thead>
              <Tr>
                {columns.map((col) => (
                  <Th key={col.key}>{col.header}</Th>
                ))}
                {(onView || onEdit || onDelete || onAdd || onExpense) && (
                  <Th>Actions</Th>
                )}
              </Tr>
            </Thead>
            <Tbody>
              {loading ? (
                <Tr>
                  <Td colSpan={columns.length + 1} textAlign="center" py={6}>
                    <Spinner size="md" />
                  </Td>
                </Tr>
              ) : Array.isArray(data) && data.length > 0 ? (
                data.map((row, index) => (
                  <Tr key={index} _hover={{ bg: rowHoverBg }}>
                    {columns.map((col) => (
                      <Td
                        key={col.key}
                        onClick={() => onRowClick && onRowClick(row)}
                        cursor={onRowClick ? "pointer" : "default"}
                        _hover={onRowClick ? { color: "blue.500" } : undefined}
                      >
                        {col.render
                          ? col.render(row[col.key], row)
                          : (row[col.key] ?? "-")}
                      </Td>
                    ))}

                    {(onView || onEdit || onDelete || onAdd || onExpense) && (
                      <Td>
                        <HStack spacing={2}>
                          {onView && (
                            <Tooltip
                              color="app.primary"
                              bg="app.hoverColor"
                              label="View"
                            >
                              <IconButton
                                aria-label="View"
                                icon={<MdVisibility />}
                                size="sm"
                                color="app.primary"
                                _hover={{ bg: "app.hoverColor" }}
                                onClick={() => onView(row)}
                                variant="ghost"
                              />
                            </Tooltip>
                          )}
                          {onEdit && (
                            <Tooltip
                              color="app.primary"
                              bg="app.hoverColor"
                              label="Edit"
                              fontSize="sm"
                            >
                              <IconButton
                                aria-label="Edit"
                                icon={<MdEdit />}
                                size="sm"
                                color="app.primary"
                                onClick={() => onEdit(row)}
                                variant="ghost"
                                _hover={{ bg: "app.hoverColor" }}
                              />
                            </Tooltip>
                          )}
                          {onDelete && (
                            <Tooltip
                              color="app.primary"
                              bg="app.hoverColor"
                              label="Delete"
                              fontSize="sm"
                            >
                              <IconButton
                                aria-label="Delete"
                                icon={<MdDelete />}
                                size="sm"
                                onClick={() => onDelete(row)}
                                variant="ghost"
                                color="app.primary"
                                _hover={{
                                  bg: "app.hoverColor",
                                  // color: "white",
                                }}
                              />
                            </Tooltip>
                          )}
                          {onAdd && (
                            <Tooltip
                              color="app.primary"
                              bg="app.hoverColor"
                              label="Add Branch"
                              fontSize="sm"
                            >
                              <IconButton
                                aria-label="Add Branch"
                                icon={<AddIcon />}
                                size="sm"
                                onClick={() =>
                                  router.push(
                                    `/addbranch/add/${row.id || row.companyId}`,
                                  )
                                }
                                variant="ghost"
                                _hover={{ bg: "blue.400", color: "white" }}
                              />
                            </Tooltip>
                          )}
                          {onExpense && (
                            <Tooltip label="Add Expenses" fontSize="sm">
                              <IconButton
                                aria-label="Add Expenses"
                                icon={<FaMoneyCheck />}
                                size="sm"
                                onClick={() => onExpense(row)}
                                variant="ghost"
                                _hover={{ bg: "blue.400", color: "white" }}
                              />
                            </Tooltip>
                          )}
                          {/* other actions */}
                          {extraActions && extraActions(row)}
                        </HStack>
                      </Td>
                    )}
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td
                    colSpan={columns.length + 1}
                    textAlign="center"
                    py={6}
                    color="gray.500"
                  >
                    No data available
                  </Td>
                </Tr>
              )}
            </Tbody>
          </ChakraTable>
        </TableContainer>
      )}
    </Box>
  );
};

export default DataTable;
