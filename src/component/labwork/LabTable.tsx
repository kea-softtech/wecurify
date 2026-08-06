// "use client";

// import { useEffect, useState } from "react";

// import { getDoctorLaboratoryWork } from "@/src/app/api/labworkapi";
// import type { LaboratoryWorkList } from "@/src/component/interfaces/wecurify";
// import {
//   Spinner,
//   Table,
//   Tbody,
//   Td,
//   Text,
//   Th,
//   Thead,
//   Tr,
// } from "@chakra-ui/react";

// interface Props {
//   doctorId: string;
// }

// export default function LaboratoryTable({ doctorId }: Props) {
//   const [laboratoryWork, setLaboratoryWork] = useState<LaboratoryWorkList[]>(
//     [],
//   );

//   const [loading, setLoading] = useState(false);

//   const fetchLaboratoryWork = async () => {
//     try {
//       setLoading(true);
//       const response = await getDoctorLaboratoryWork(doctorId);
//       console.log("Laboratory Work Response:", response);
//       setLaboratoryWork(response.data);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (doctorId) {
//       fetchLaboratoryWork();
//     }
//   }, [doctorId]);

//   if (loading) {
//     return <Spinner />;
//   }

//   if (laboratoryWork.length === 0) {
//     return <Text>No Laboratory Work Found</Text>;
//   }

//   return (
//     <Table>
//       <Thead>
//         <Tr>
//           <Th>Work Name</Th>
//           <Th>Lab</Th>
//           <Th>Patient</Th>
//           <Th>Clinic</Th>
//           <Th>Price</Th>
//           <Th>Contact</Th>
//           <Th>Given Date</Th>
//         </Tr>
//       </Thead>

//       <Tbody>
//         {laboratoryWork.map((item) => (
//           <Tr key={item.id}>
//             <Td>{item.workName}</Td>

//             <Td>{item.lab?.labName}</Td>

//             <Td>{item.patient?.fullName}</Td>

//             <Td>{item.clinic?.clinicName}</Td>

//             <Td>{item.price}</Td>

//             <Td>{item.contact}</Td>

//             <Td>{new Date(item.givenDate).toLocaleDateString()}</Td>
//           </Tr>
//         ))}
//       </Tbody>
//     </Table>
//   );
// }
"use client";

import type { LaboratoryWorkList } from "@/src/component/interfaces/wecurify";
import { ViewIcon } from "@chakra-ui/icons";
import {
  IconButton,
  Spinner,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";

interface Props {
  laboratoryWork: LaboratoryWorkList[];
  loading: boolean;
  onViewDetails: (id: string) => void;
}

export default function LaboratoryTable({
  laboratoryWork,
  loading,
  onViewDetails,
}: Props) {
  if (loading) {
    return <Spinner />;
  }

  if (laboratoryWork.length === 0) {
    return <Text>No Laboratory Work Found</Text>;
  }
  console.log("Laboratory Work Data:", laboratoryWork);
  return (
    <Table>
      <Thead>
        <Tr>
          <Th>Work Name</Th>
          <Th>Lab</Th>
          <Th>Patient</Th>
          <Th>Clinic</Th>
          <Th>Price</Th>
          <Th>Contact</Th>
          <Th>Given Date</Th>
          <Th>Details</Th>
        </Tr>
      </Thead>

      <Tbody>
        {laboratoryWork.map((item) => (
          <Tr key={item.id}>
            <Td>{item.workName}</Td>
            <Td>{item.lab?.labName}</Td>
            <Td>{item.patient?.fullName}</Td>
            <Td>{item.clinic?.clinicName}</Td>
            <Td>{item.price}</Td>
            <Td>{item.contact}</Td>
            <Td>{new Date(item.givenDate).toLocaleDateString()}</Td>
            <Td>
              <IconButton
                aria-label="View details"
                icon={<ViewIcon />}
                color="app.primary"
                size="sm"
                onClick={() => onViewDetails(item.id)}
              />
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  );
}
