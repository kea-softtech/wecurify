"use client";

import { ReactNode } from "react";
import {
  Flex,
  Heading,
  Button,
} from "@chakra-ui/react";

interface PageHeaderProps {
  title: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  leftContent?: ReactNode;
}

export default function PageHeader({
  title,
  buttonLabel,
  onButtonClick,
  leftContent,
}: PageHeaderProps) {
  return (
    <Flex
      justify="space-between"
      align="center"
      mb={6}
      flexWrap="wrap"
      gap={4}
    >
      <Heading size="lg">{title}</Heading>

      <Flex align="center" gap={3}>
        {leftContent}

        {buttonLabel && (
          <Button
            colorScheme="blue"
            onClick={onButtonClick}
          >
            {buttonLabel}
          </Button>
        )}
      </Flex>
    </Flex>
  );
}