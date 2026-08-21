"use client";

import { getPaymentReport } from "@/src/app/api/paymentapi";
import PaymentChart from "@/src/component/payment/PaymentBarChart";
import { Box, Flex, Select, Text } from "@chakra-ui/react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Report() {
  const doctorId = useParams().id as string;
  const currentDate = new Date();

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;

  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);

  const [monthlyData, setMonthlyData] = useState<
    { label: string; amount: number }[]
  >([]);

  const [yearlyData, setYearlyData] = useState<
    { label: string; amount: number }[]
  >([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const [monthly, yearly] = await Promise.all([
          getPaymentReport({
            doctorId,
            year,
            month,
            type: "monthly",
          }),

          getPaymentReport({
            doctorId,
            year,
            type: "yearly",
          }),
        ]);

        setMonthlyData(monthly);
        setYearlyData(yearly);
      } catch (error) {
        console.error("Failed to fetch reports:", error);
      }
    };

    fetchReports();
  }, [doctorId, year, month]);

  return (
    <Box p={4}>
      <Flex gap={6} mb={6}>
        <Box>
          <Text mb={2}>Select Year</Text>

          <Select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {Array.from(
              { length: new Date().getFullYear() - 2018 + 1 },
              (_, index) => 2018 + index,
            ).map((yearOption) => (
              <option key={yearOption} value={yearOption}>
                {yearOption}
              </option>
            ))}
          </Select>
        </Box>

        <Box>
          <Text mb={2}>Select Month</Text>

          <Select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
          >
            {MONTHS.map((monthName, index) => (
              <option key={monthName} value={index + 1}>
                {monthName}
              </option>
            ))}
          </Select>
        </Box>
      </Flex>
      <Box
        border="1px solid"
        borderColor="gray.200"
        borderRadius="md"
        p={4}
        mb={6}
      >
        <Text textAlign="center" fontSize="20px" fontWeight="600" mb={4}>
          Monthly Payments
        </Text>

        <PaymentChart type="line" data={monthlyData} label="Day Payments" />
      </Box>
      <Box border="1px solid" borderColor="gray.200" borderRadius="md" p={4}>
        <Text textAlign="center" fontSize="20px" fontWeight="600" mb={4}>
          Yearly Payments
        </Text>

        <PaymentChart type="bar" data={yearlyData} label="Monthly Payments" />
      </Box>
    </Box>
  );
}
