// "use client";

// import { ReactNode } from "react";
// import { Flex, Heading, HStack } from "@chakra-ui/react";

// interface MainNavProps {
//   title: string;
//   leftContent?: ReactNode; // Back button, etc.
//   rightContent?: ReactNode; // Done, Book, Logout, etc.
// }

// export default function MainNav({
//   title,
//   leftContent,
//   rightContent,
// }: MainNavProps) {
//   return (
//     <Flex
//       as="nav"
//       justify="space-between"
//       align="center"
//       bg="app.primary"
//       color="app.color"
//       px={6}
//       py={4}
//       boxShadow="sm"
//     >
//       {/* Left side: button + title together */}
//       <HStack spacing={4}>
//         {leftContent}
//         <Heading size="md">{title}</Heading>
//       </HStack>

//       {/* Right side (optional buttons) */}
//       {rightContent ?? <div />}
//     </Flex>
//   );
// }

// src/component/ui/MainNav.tsx

"use client";

import { Box, Button, Flex, Heading, HStack } from "@chakra-ui/react";
import { useHeader } from "./headercontext";

export default function MainNav() {
  const { title, actions } = useHeader();

  return (
    <Box bg="app.primary" px={6} py={4}>
      <Flex justify="space-between" align="center">
        <Heading size="md" color="white">
          {title}
        </Heading>

        <HStack spacing={3}>
          {actions.map((action) => (
            <Button key={action.label} size="sm" onClick={action.onClick}>
              {action.label}
            </Button>
          ))}
        </HStack>
      </Flex>
    </Box>
  );
}
