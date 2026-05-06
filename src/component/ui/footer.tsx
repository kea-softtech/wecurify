"use client";
import {
  Box,
  Container,
  Grid,
  GridItem,
  Text,
  Stack,
  Link,
  Icon,
  HStack,
} from "@chakra-ui/react";
import { FaFacebook } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import NextImage from "next/image";
import { CiLinkedin } from "react-icons/ci";
import { CiMobile3 } from "react-icons/ci";

export default function Footer() {
  return (
    <Box as="footer" bg="gray.50" py={10}>
      <Container maxW="container.xl">
        <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={8}>
          {/* Logo */}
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

          {/* About */}
          <GridItem>
            <Text color="app.gray" fontWeight="bold" mb={3}>
              About
            </Text>
            <Stack spacing={2}>
              <Link href="http://keasofttech.com/" isExternal>
                About us
              </Link>
              <Link href="http://keasofttech.com/" isExternal>
                Services
              </Link>
            </Stack>
          </GridItem>

          {/* Contact */}
          <GridItem>
            <Text color="app.gray" fontWeight="bold" mb={3}>
              Contact with Us
            </Text>

            <Stack spacing={3}>
              <Link href="tel:+919021783274">
                <HStack spacing={2}>
                  <Icon as={CiMobile3} boxSize={5} />
                  <Text color="app.gray">+91 9021783274</Text>
                </HStack>
              </Link>

              <Link href="mailto:info@wecurify.com">
                <HStack color="app.gray" spacing={2}>
                  <Icon as={MdOutlineEmail} boxSize={5} />
                  <Text >info@wecurify.com</Text>
                </HStack>
              </Link>
            </Stack>
          </GridItem>

          {/* Social */}
          <GridItem>
            <Text color="app.gray" fontWeight="bold" mb={3}>
              Follow us
            </Text>
            <Stack direction="row" spacing={4}>
              <Link
                href="https://www.facebook.com/profile.php?id=100080058115293"
                isExternal
                color="blue"
              >
                <Icon as={FaFacebook} boxSize={6} color="blue.500" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/keasofttech/"
                isExternal
              >
                <Icon as={CiLinkedin} boxSize={6} color="blue.500" />
              </Link>
              <Link href="mailto:info@wecurify.com">
                <Icon as={MdOutlineEmail} boxSize={6} color="red.500" />
              </Link>
            </Stack>
          </GridItem>
        </Grid>

        {/* Bottom Section */}
        <Grid templateColumns={{ base: "1fr", md: "2fr 1fr" }} mt={10}>
          <GridItem />
          <GridItem textAlign={{ base: "left", md: "right" }}>
            <Text fontSize="sm">
              &copy; {new Date().getFullYear()} wecurify
            </Text>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
