"use client";

import { Flex, GridItem, Link, Text } from "@chakra-ui/react";
import NextImage from "next/image";

export default function Navbar() {
  return (
    <Flex
      bg="white"
      px={6}
      py={3}
      justify="space-between"
      align="center"
      shadow="sm"
    >
      <GridItem>
        <Link>
          <NextImage
            src="/images/logo/small_wecurify_logo@3x.png"
            alt="App Logo"
            width={150}
            height={50}
          />
        </Link>
      </GridItem>
    </Flex>
  );
}
