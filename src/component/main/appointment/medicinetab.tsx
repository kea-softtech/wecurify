"use client";
import React from "react";
import { Button, useDisclosure } from "@chakra-ui/react";
import MedicinesModal from "./medicinemodal";

const MedicinesTab = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      {/* Button to open modal */}
      <Button colorScheme="blue" onClick={onOpen}>
        Add Medicines
      </Button>

      {/* Modal */}
      <MedicinesModal isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default MedicinesTab;
