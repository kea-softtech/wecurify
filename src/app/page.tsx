// app/login/page.tsx
"use client";

import { Box } from "@chakra-ui/react";
import LoginPage from "../component/ui/login";

export default function APP() {
  return (
    <>
      <Box bg={"blue.700"}>
        <LoginPage />
      </Box>
    </>
  );
}
