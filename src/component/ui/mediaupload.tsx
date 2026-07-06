"use client";

import { deleteDocument, uploadDocument } from "@/src/app/api/clinicapi";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Select,
  Stack,
  useToast,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Docs } from "../constants/wecurify";

interface DocumentUploadProps {
  entityType: "CLINIC" | "CONSULTATION" | "DOCTOR";
  entityId: string;
  docTypes?: { label: string; value: string }[];
  initialDocs?: Docs[];
  onUploadSuccess?: (doc: any) => void;
  onDeleteSuccess?: (fileId: string) => void;
  redirectPath?: string;
}

export default function DocumentUpload({
  entityType,
  entityId,
  docTypes = [{ label: "Select Media File", value: " " }],
  initialDocs = [],
  onUploadSuccess,
  onDeleteSuccess,
  redirectPath,
}: DocumentUploadProps) {
  const toast = useToast();
  const router = useRouter();
  console.log("entityId   :", entityId);
  console.log({
    entityId,
    entityType,
  });

  const [selectedFile, setSelectedFile] = useState<File[]>([]);
  const [docType, setDocType] = useState(docTypes[0]?.value || "");
  const [uploadedDocs, setUploadedDocs] = useState<Docs[]>(initialDocs);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<
    { url: string; type: string; name: string }[]
  >([]);
  const handleDelete = async (fileId: string, fileUrl: string) => {
    try {
      await deleteDocument(fileId, entityType, fileUrl);

      setUploadedDocs((prev) => prev.filter((doc) => doc.fileId !== fileId));

      onDeleteSuccess?.(fileId);

      toast({
        title: "Document deleted",
        status: "success",
        position: "top-right",
        duration: 3000,
      });
    } catch (error) {
      toast({
        title: "Delete failed",
        description: "error",
        status: "error",
        position: "top-right",
        duration: 3000,
      });
    }
  };

  return (
    <Box bg="white" p={5} borderRadius="xl" boxShadow="md" mt={6}>
      <Heading size="sm" mb={4}>
        Upload Documents
      </Heading>

      <Stack direction={{ base: "column", md: "row" }} spacing={4} mb={4}>
        <FormControl>
          <FormLabel>Document Type</FormLabel>
          <Select value={docType} onChange={(e) => setDocType(e.target.value)}>
            {docTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Select File</FormLabel>
          <Input
            type="file"
            accept="*/*"
            multiple
            onChange={async (e) => {
              const files = Array.from(e.target.files || []);
              if (!files.length) return;

              setSelectedFile(files);
              const preview = files.map((file) => ({
                url: URL.createObjectURL(file),
                type: file.type,
                name: file.name,
              }));

              setPreviewUrl(preview);
              try {
                setUploading(true);

                const uploadResult = await Promise.all(
                  files.map((file) =>
                    uploadDocument({
                      file,
                      folder: `/wecurify/${entityType}`,
                      docType,
                      entityType,
                      entityId,
                    }),
                  ),
                );

                console.log(uploadResult);
                setUploadedDocs((prev) => [...prev, ...uploadResult]);

                uploadResult.forEach((res) => onUploadSuccess?.(res));

                toast({
                  title: "Document uploaded",
                  status: "success",
                  duration: 3000,
                  isClosable: true,
                  position: "top-right",
                });

                setSelectedFile([]);
                setPreviewUrl([]);
              } catch (err) {
                toast({
                  title: "Upload failed",
                  description: `${err}`,
                  status: "error",
                  position: "top-right",
                  duration: 3000,
                });
              } finally {
                setUploading(false);
              }
            }}
          />
        </FormControl>

        {/* <Button
          mt={6}
          colorScheme="green"
          onClick={handleUpload}
          isDisabled={!selectedFile}
          isLoading={uploading}
        >
          Upload
        </Button> */}
      </Stack>

      {previewUrl.length > 0 && (
        <Stack direction="row" mt={3} wrap="wrap">
          {previewUrl.map((file, i) =>
            file.type.startsWith("image/") ? (
              <Box
                key={i}
                as="img"
                src={file.url}
                maxH="100px"
                borderRadius="md"
              />
            ) : (
              <Box key={i} p={4} borderWidth="1px" borderRadius="md">
                📄 {file.name}
              </Box>
            ),
          )}
        </Stack>
      )}

      {uploadedDocs.map((doc) => (
        <Stack
          key={doc.fileId}
          direction="row"
          align="center"
          justify="space-between"
          p={2}
          borderWidth={1}
          borderRadius="md"
          mb={2}
        >
          <Box
            as="img"
            src={doc.fileUrl}
            boxSize="60px"
            objectFit="cover"
            borderRadius="md"
          />

          <Stack direction="row">
            <Button
              size="sm"
              colorScheme="blue"
              onClick={() => window.open(doc.fileUrl, "_blank")}
            >
              Preview
            </Button>

            <Button
              size="sm"
              colorScheme="red"
              onClick={() => handleDelete(doc.fileId, doc.fileUrl)}
            >
              Delete
            </Button>
          </Stack>
        </Stack>
      ))}

      {redirectPath && (
        <HStack mt={4}>
          <Button
            size="sm"
            colorScheme="blue"
            onClick={() => router.push(redirectPath)}
          >
            Complete
          </Button>
        </HStack>
      )}
    </Box>
  );
}
