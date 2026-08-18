// import { generateAllMonthlyInvoices } from "@/src/lib/prescriptionhelper";
// import { NextResponse } from "next/server";

// export async function GET(req: Request) {
//   try {
//     const authHeader = req.headers.get("authorization");

//     if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Unauthorized",
//         },
//         { status: 401 },
//       );
//     }

//     const now = new Date();

//     const previousMonth = new Date(
//       Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1, 0, 0, 0, 0),
//     );

//     console.log("Generating invoices for:", previousMonth.toISOString());

//     const invoices = await generateAllMonthlyInvoices(previousMonth);

//     return NextResponse.json({
//       success: true,
//       billingMonth: previousMonth.toISOString(),
//       invoiceCount: invoices.length,
//     });
//   } catch (error) {
//     console.error("Generate billing error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to generate invoices",
//       },
//       { status: 500 },
//     );
//   }
// }

import { generateAllMonthlyInvoices } from "@/src/lib/prescriptionhelper";

import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const now = new Date();

    const previousMonth = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1, 0, 0, 0, 0),
    );

    console.log("Generating invoices for:", previousMonth.toISOString());

    const invoices = await generateAllMonthlyInvoices(previousMonth);

    return NextResponse.json({
      success: true,
      billingMonth: previousMonth.toISOString(),
      invoiceCount: invoices.length,
    });
  } catch (error) {
    console.error("Generate billing error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to generate invoices",
      },
      { status: 500 },
    );
  }
}
