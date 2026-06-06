"use client";
import GeneralInfo from "@/src/component/main/appointment/generalinfo";
import MedicinesModal from "@/src/component/main/appointment/medicinemodal";
import MedicinesTab from "@/src/component/main/appointment/medicinetab";
import Symptoms from "@/src/component/main/appointment/symptomstab";
import LoginPage from "@/src/component/ui/login";
import React from "react";

const AppointmentPage = () => {
  return (
    <>
      {/* <GeneralInfo />
      <Symptoms />
      <MedicinesModal />
      <MedicinesTab /> */}
      <LoginPage role="patient" />
    </>
  );
};

export default AppointmentPage;
