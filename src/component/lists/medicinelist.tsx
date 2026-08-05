import { deleteMedicine, getDocotorMedicine } from "@/src/app/api/medicineapi";
import MedicineModal from "@/src/doctor/modalbox/medicinemodal";
import { useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { MedicineIB } from "../interfaces/wecurify";
import DataTable from "../ui/table";

interface props {
  docId: string;
}
const MedicineList = ({ docId }: props) => {
  const [data, setData] = useState<MedicineIB[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetch();
  }, []);

  const fetch = async () => {
    try {
      setLoading(true);
      const medData = await getDocotorMedicine(docId);
      setData(medData.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsOpen(true);
    fetch();
  };

  const handleDelete = async (row: MedicineIB) => {
    try {
      await deleteMedicine(row.id);
      toast({
        description: "Medicine deleted",
        duration: 3000,
        status: "success",
        position: "top-right",
      });
      await fetch();
    } catch (error) {
      console.log(error);
    }
  };
  const column = [
    { key: "name", header: "Medicine Name" },
    { key: "mg", header: "mg/dL" },
  ];

  return (
    <>
      <DataTable
        title={"Medicine List"}
        loading={loading}
        columns={column}
        data={data}
        addButton={{ label: "Add Medicine", onClick: handleAdd }}
        onDelete={handleDelete}
      />
      <MedicineModal
        doctorId={docId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSuccess={() => {
          fetch();
          setIsOpen(false);
        }}
      />
    </>
  );
};

export default MedicineList;
