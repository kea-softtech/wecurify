"use client";

import { HStack, IconButton, Tooltip } from "@chakra-ui/react";
import { ViewIcon, EditIcon, DeleteIcon, MinusIcon } from "@chakra-ui/icons";

interface ActionButtonsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onExtract?: () => void;
  isViewDisabled?: boolean;
  isEditDisabled?: boolean;
  isDeleteDisabled?: boolean;
  isExtractDisabled?: boolean;
}

export default function ActionButtons({
  onView,
  onEdit,
  onDelete,
  onExtract,
  isViewDisabled = false,
  isEditDisabled = false,
  isDeleteDisabled = false,
  isExtractDisabled = false,
}: ActionButtonsProps) {
  return (
    <HStack spacing={2}>
      {onView && (
        <Tooltip color="app.primary" bg="app.hoverColor" label="View">
          <IconButton
            aria-label="View"
            icon={<ViewIcon />}
            size="sm"
            variant="ghost"
            color="app.primary"
            _hover={{
              bg: "app.hoverColor",
            }}
            onClick={onView}
            isDisabled={isViewDisabled}
          />
        </Tooltip>
      )}

      {onEdit && (
        <Tooltip color="app.primary" bg="app.hoverColor" label="Edit">
          <IconButton
            aria-label="Edit"
            icon={<EditIcon />}
            size="sm"
            variant="ghost"
            color="app.primary"
            _hover={{
              bg: "app.hoverColor",
            }}
            onClick={onEdit}
            isDisabled={isEditDisabled}
          />
        </Tooltip>
      )}
      {onExtract && (
        <Tooltip color="app.primary" bg="app.hoverColor" label="Extract Stock">
          <IconButton
            aria-label="Extract Stock"
            icon={<MinusIcon />}
            size="sm"
            variant="ghost"
            color="app.primary"
            _hover={{
              bg: "app.hoverColor",
            }}
            onClick={onExtract}
            isDisabled={isExtractDisabled}
          />
        </Tooltip>
      )}
      {onDelete && (
        <Tooltip color="app.primary" bg="app.hoverColor" label="Delete">
          <IconButton
            aria-label="Delete"
            icon={<DeleteIcon />}
            size="sm"
            variant="ghost"
            color="app.primary"
            _hover={{
              bg: "app.hoverColor",
            }}
            onClick={onDelete}
            isDisabled={isDeleteDisabled}
          />
        </Tooltip>
      )}
    </HStack>
  );
}
