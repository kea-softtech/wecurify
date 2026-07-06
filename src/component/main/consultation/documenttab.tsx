"use client";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Docs } from "../../constants/wecurify";
import { getDocuments } from "@/src/app/api/clinicapi";
import DocumentUpload from "../../ui/mediaupload";

interface props {
  consultationId?: string;
}
const DocumentTab = ({ consultationId }: props) => {
  console.log("consultationId-----------", consultationId);
  const params = useParams();
  const id = params.id as string;
  const [docs, setDocs] = useState<Docs[]>([]);
  const searchParams = useSearchParams();
  const clinicId = searchParams.get("cId");
  const pId = searchParams.get("pId");
  const appointmentId = searchParams.get("aptId") ?? "";
  useEffect(() => {
    const fetch = async () => {
      const res = await getDocuments({
        fieldName: "consultationId",
        entityId: consultationId!,
      });
      // console.log(res);
      setDocs(res.data);
    };
    fetch();
  }, []);
  return (
    <>
      <DocumentUpload
        entityId={consultationId!}
        entityType="CONSULTATION"
        redirectPath={`/doctor/${id}/consultation?aptId=${appointmentId}&pId=${pId}&cId=${clinicId}`}
        docTypes={[
          { label: "Select media", value: " " },
          { label: "Image", value: "image" },
          { label: "PDF", value: "pdf" },
        ]}
        initialDocs={docs}
      />
    </>
  );
};

export default DocumentTab;
