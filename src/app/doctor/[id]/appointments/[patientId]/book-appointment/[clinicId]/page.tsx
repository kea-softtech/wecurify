"use client";
import BookSlotPage from "@/src/component/main/appointment/bookslot";
import { useParams } from "next/navigation";
import React from "react";

const BookSloPage = () => {
  const params = useParams();
  const docId = params.id as string;
  const pId = params.patientId as string;
  const cId = params.clinicId as string;
  return (
    <>
      <BookSlotPage clinicId={cId} />
    </>
  );
};

export default BookSloPage;
