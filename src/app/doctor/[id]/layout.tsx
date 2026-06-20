import Sidebar from "@/src/component/ui/sidebar";
import MainNav from "@/src/component/ui/mainNav";
import { Flex, Box } from "@chakra-ui/react";
import { HeaderProvider } from "@/src/component/ui/headercontext";

export default async function DoctorLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <HeaderProvider>
        {" "}
        <Flex minH="100vh" direction="column">
          <MainNav />

          <Flex flex="1">
            <Sidebar doctorId={id} />

            <Box flex="1" p={6}>
              {children}
            </Box>
          </Flex>
        </Flex>
      </HeaderProvider>
    </>
  );
}
