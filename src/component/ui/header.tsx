"use client";

import { Box, Container, Image } from "@chakra-ui/react";
import Link from "next/link";

export default function Header() {
  return (
    <Box bg="white" boxShadow="sm" py={3}>
      <Container maxW="container.xl">
        <Link href="/">
          <Image
            src="/images/logo/small_wecurify_logo@3x.png"
            alt="App Logo"
            maxH="40px"
            width="auto"
            cursor="pointer"
          />
        </Link>
      </Container>
    </Box>
  );
}
