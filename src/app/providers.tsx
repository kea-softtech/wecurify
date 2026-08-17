// "use client";

// import { ChakraProvider } from "@chakra-ui/react";
// import theme from "../theme/theme";

// export default function Providers({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return <ChakraProvider theme={theme}>{children}</ChakraProvider>;
// }"use client";

import { ChakraProvider } from "@chakra-ui/react";
import theme from "../theme/theme";
import { HeaderProvider } from "../component/ui/headercontext";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ChakraProvider theme={theme}>
      <HeaderProvider>{children}</HeaderProvider>
    </ChakraProvider>
  );
}