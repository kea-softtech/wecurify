"use client";

import { getDoctorAppointmentsWithStatus } from "@/src/app/api/clinicapi";
import { useHeader } from "@/src/component/ui/headercontext";
import DataTable from "@/src/component/ui/table";
import { Box, Flex, Input, Text } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface PaymentAppointment {
  id: string;
  patientId: string;
  clinicId: string;

  patient?: {
    fullName?: string;
    mobile?: string;
  };
  slot: {
    schedule: {
      consultationFee: string;
    };
  };
  paymentDate?: string;
  appointmentDate?: string;
  status?: string;
}

export default function PaymentReport() {
  const params = useParams();
  const doctorId = params.id as string;
  const [payments, setPayments] = useState<PaymentAppointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: "Completed Payments",
    });
  }, []);

  useEffect(() => {
    if (!doctorId) return;

    const fetchCompletedAppointments = async () => {
      try {
        setLoading(true);

        const response = await getDoctorAppointmentsWithStatus(
          doctorId,
          "COMPLETED",
        );

        setPayments(response.data || []);
      } catch (error) {
        console.error("Failed to fetch completed payments:", error);
        setPayments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCompletedAppointments();
  }, [doctorId]);

  const columns = [
    {
      key: "patientName",
      header: "Patient Name",
    },
    {
      key: "amount",
      header: "Amount",
      render: (value: number) =>
        value !== undefined && value !== null
          ? `₹${value.toLocaleString("en-IN")}`
          : "-",
    },
    {
      key: "paymentDate",
      header: "Payment Date",
      render: (value: string) =>
        value ? new Date(value).toLocaleDateString("en-GB") : "-",
    },
    {
      key: "status",
      header: "Status",
      render: (value: string) => (
        <Text color="green.500" fontWeight="600">
          {value}
        </Text>
      ),
    },
  ];

  const tableData = payments.map((appointment) => ({
  ...appointment,

  patientName: appointment.patient?.fullName || "-",

  amount: Number(
    appointment.slot.schedule.consultationFee
  ),

  paymentDate: appointment.appointmentDate,

  status: appointment.status,
}));

const filteredPayments = tableData.filter((payment) => {
  if (!startDate && !endDate) {
    return true;
  }

  if (!payment.paymentDate) {
    return false;
  }

  const paymentDate = new Date(payment.paymentDate);
  paymentDate.setHours(0, 0, 0, 0);

  if (startDate) {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);

    if (paymentDate < start) {
      return false;
    }
  }

  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    if (paymentDate > end) {
      return false;
    }
  }

  return true;
});

  return (
    <Box p={4}>
      {/* Date Range Filter */}
      <Box mb={5}>
        <Flex gap={5} direction={{ base: "column", md: "row" }}>
          <Box>
            <Text mb={2} fontSize="sm" fontWeight="600" color="gray.700">
              Start Date
            </Text>

            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              bg="white"
              borderColor="gray.300"
            />
          </Box>

          <Box>
            <Text mb={2} fontSize="sm" fontWeight="600" color="gray.700">
              End Date
            </Text>

            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              bg="white"
              borderColor="gray.300"
            />
          </Box>
        </Flex>
      </Box>

      {/* Table */}
      <DataTable
        title=""
        columns={columns}
        data={filteredPayments}
        loading={loading}
      />
    </Box>
  );
}
