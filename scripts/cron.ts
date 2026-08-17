// import cron from "node-cron";

// const CRON_SECRET = process.env.CRON_SECRET;
// // ("0 0 1 * *") use this for production
// cron.schedule("* * * * *", async () => {
//   try {
//     console.log("Running billing cron...");

//     const response = await fetch(
//       "http://localhost:3000/api/prescription/billing/generate",
//       {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${CRON_SECRET}`,
//         },
//       },
//     );

//     const data = await response.json();

//     console.log("Billing response:", data);
//   } catch (error) {
//     console.error("Billing cron failed:", error);
//   }
// });

// console.log("Billing cron started...");
import "dotenv/config";
import cron from "node-cron";

const CRON_SECRET = process.env.CRON_SECRET;

console.log("CRON_SECRET loaded:", !!CRON_SECRET);

// ("0 0 1 * *") use this for production
cron.schedule("* * * * *", async () => {
  try {
    console.log("Running billing cron...");

    const response = await fetch(
      "http://localhost:3000/api/prescription/billing/generate",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${CRON_SECRET}`,
        },
      },
    );

    const data = await response.json();

    console.log("Billing response:", data);
  } catch (error) {
    console.error("Billing cron failed:", error);
  }
});

console.log("Billing cron started...");
