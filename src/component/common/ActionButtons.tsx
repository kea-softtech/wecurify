"use client";

import {
  HStack,
  IconButton,
  Tooltip,
} from "@chakra-ui/react";
import {
  ViewIcon,
  EditIcon,
  DeleteIcon,
} from "@chakra-ui/icons";

interface ActionButtonsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;

  isViewDisabled?: boolean;
  isEditDisabled?: boolean;
  isDeleteDisabled?: boolean;
}

export default function ActionButtons({
  onView,
  onEdit,
  onDelete,
  isViewDisabled = false,
  isEditDisabled = false,
  isDeleteDisabled = false,
}: ActionButtonsProps) {
  return (
    <HStack spacing={2}>
      {onView && (
        <Tooltip label="View">
          <IconButton
            aria-label="View"
            icon={<ViewIcon />}
            size="sm"
            variant="ghost"
            colorScheme="blue"
            onClick={onView}
            isDisabled={isViewDisabled}
          />
        </Tooltip>
      )}

      {onEdit && (
        <Tooltip label="Edit">
          <IconButton
            aria-label="Edit"
            icon={<EditIcon />}
            size="sm"
            variant="ghost"
            colorScheme="green"
            onClick={onEdit}
            isDisabled={isEditDisabled}
          />
        </Tooltip>
      )}

      {onDelete && (
        <Tooltip label="Delete">
          <IconButton
            aria-label="Delete"
            icon={<DeleteIcon />}
            size="sm"
            variant="ghost"
            colorScheme="red"
            onClick={onDelete}
            isDisabled={isDeleteDisabled}
          />
        </Tooltip>
      )}
    </HStack>
  );
}