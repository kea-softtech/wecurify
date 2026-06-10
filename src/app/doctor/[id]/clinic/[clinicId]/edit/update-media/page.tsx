"use client";
import { getDocuments } from "@/src/app/api/clinicapi";
import { Docs } from "@/src/component/constants/wecurify";
import DocumentUpload from "@/src/component/ui/mediaupload";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const UpdateMedia = () => {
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
        redirectPath={`/doctor/clinic`}
        docTypes={[{ label: "Image", value: "image" }]}
        initialDocs={docs}
      />
    </>
  );
};

export default UpdateMedia;
