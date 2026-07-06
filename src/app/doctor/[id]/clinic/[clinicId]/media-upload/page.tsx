"use client";
import { getDocuments } from "@/src/app/api/clinicapi";
import { Docs } from "@/src/component/constants/wecurify";
import DocumentUpload from "@/src/component/ui/mediaupload";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const page = () => {
  const params = useParams();
  const id = params.clinicId as string;
  const [docs, setDocs] = useState<Docs[]>([]);
  useEffect(() => {
    const fetch = async () => {
      const res = await getDocuments({ fieldName: "clinicId", entityId: id });
      // console.log(res);
      setDocs(res.data);
    };
    fetch();
  }, []);
  return (
    <>
      <DocumentUpload
        entityId={id}
        entityType="CLINIC"
        redirectPath={`/doctor/${id}/edit`}
        docTypes={[{ label: "Select media", value: "" }]}
        initialDocs={docs}
      />
    </>
  );
};

export default page;
