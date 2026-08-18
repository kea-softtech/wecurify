// "use client";

// import {
//   Bar,
//   BarChart,
//   CartesianGrid,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
// } from "recharts";

// interface PaymentReport {
//   label: string;
//   amount: number;
// }

// interface PaymentBarChartProps {
//   data: PaymentReport[];
//   label: string;
// }

// const formatAmount = (value: number) => `₹${value.toLocaleString("en-IN")}`;

// export default function PaymentBarChart({ data, label }: PaymentBarChartProps) {
//   return (
//     <ResponsiveContainer width="100%" height={400}>
//       <BarChart data={data}>
//         <CartesianGrid strokeDasharray="3 3" />

//         <XAxis dataKey="label" />

//         <YAxis />

//         <Tooltip
//           shared={false}
//           cursor={false}
//           formatter={(value) => [
//             `₹${Number(value).toLocaleString("en-IN")}`,
//             "Total Payment",
//           ]}
//         />
//         <Bar
//           dataKey="amount"
//           name={label}
//           fill="#cbd5e0"
//           isAnimationActive={false}
//         />
//         {/* <Bar
//           dataKey="amount"
//           name={label}
//           fill="#cbd5e0"
//         /> */}
//       </BarChart>
//     </ResponsiveContainer>
//   );
// }
"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface PaymentReport {
  label: string;
  amount: number;
}

interface PaymentChartProps {
  data: PaymentReport[];
  label: string;
  type?: "bar" | "line";
}

export default function PaymentChart({
  data,
  label,
  type = "bar",
}: PaymentChartProps) {
  if (type === "line") {
    return (
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 20,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="label" tick={{ fontSize: 12 }} />

          <YAxis tick={{ fontSize: 12 }} />

          <Tooltip
            formatter={(value) => [
              `₹${Number(value).toLocaleString("en-IN")}`,
              "Total Payment",
            ]}
          />

          <Line
            type="linear"
            dataKey="amount"
            name={label}
            stroke="#2563eb"
            strokeWidth={2}
            dot={{
              r: 4,
              strokeWidth: 2,
            }}
            activeDot={{
              r: 6,
            }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="label" />

        <YAxis />

        <Tooltip
          shared={false}
          cursor={false}
          formatter={(value) => [
            `₹${Number(value).toLocaleString("en-IN")}`,
            "Total Payment",
          ]}
        />

        <Bar
          dataKey="amount"
          name={label}
          fill="#cbd5e0"
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
