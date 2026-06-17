"use client";

import { deleteDocument, uploadDocument } from "@/src/app/api/clinicapi";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  Heading,
  Stack,
  useToast,
  HStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface DocumentUploadProps {
  entityType: "CLINIC" | "CONSULTATION";
  entityId: string;
  docTypes?: { label: string; value: string }[];
  initialDocs?: any[];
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
  const [uploadedDocs, setUploadedDocs] = useState<any[]>(initialDocs);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string[]>([]);
  useEffect(() => {
    if (initialDocs.length !== uploadedDocs.length) {
      setUploadedDocs(initialDocs);
    }
  }, [initialDocs]);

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
    } catch (err: any) {
      toast({
        title: "Delete failed",
        description: err.message,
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
            accept="image/*"
            multiple
            onChange={async (e) => {
              const files = Array.from(e.target.files || []);
              if (!files.length) return;

              setSelectedFile(files);
              const preview = files.map((file) => URL.createObjectURL(file));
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
          {previewUrl.map((url, i) => (
            <Box key={i} as="img" src={url} maxH="100px" borderRadius="md" />
          ))}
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
