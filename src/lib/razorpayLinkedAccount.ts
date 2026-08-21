interface CreateLinkedAccountInput {
  clinicName: string;
  clinicEmail: string;
  clinicNumber: string;
  address?: string;
  accountNumber: string;
  IFSCcode: string;
}

export async function createRazorpayLinkedAccount(
  data: CreateLinkedAccountInput,
) {
  const response = await fetch("https://api.razorpay.com/v2/accounts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "Basic " +
        Buffer.from(
          `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`,
        ).toString("base64"),
    },
    body: JSON.stringify({
      email: data.clinicEmail,
      phone: data.clinicNumber,
      type: "route",
      reference_id: `clinic_${Date.now()}`,
      legal_business_name: data.clinicName,
      business_type: "individual",
      customer_facing_business_name: data.clinicName,
      profile: {
        category: "healthcare",
        addresses: {
          registered: {
            street1: data.address || "",
          },
        },
      },

      legal_info: {
        pan: "",
      },
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    console.error("Razorpay Linked Account Error:", result);

    throw new Error(
      result?.error?.description || "Failed to create Razorpay Linked Account",
    );
  }

  return result;
}
