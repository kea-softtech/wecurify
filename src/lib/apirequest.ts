export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL; // relative path (Next.js handles it)
async function apiRequest(model: string, method: string, body?: any) {
  console.log("API request-------", { model, method, body });
  // Build URL
  const url =
    body && method === "GET"
      ? `${BASE_URL}/${model}?${new URLSearchParams(
          body as Record<string, string>,
        ).toString()}`
      : `${BASE_URL}/${model}`;

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: method !== "GET" && body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });
  // console.log("API response status:", res);
  if (!res.ok) {
    const text = await res.text();
    console.error("API request failed:", text);
    throw new Error("API request failed");
  }

  const result = await res.json();
  // console.log("api request", result.data.data ?? result.data ?? result);
  // return result.data.data ?? result.data ?? result;

  // Safely access nested data without crashing
  // const primary = result?.data?.data ?? result?.data ?? result ?? [];

  return result;
}

export default apiRequest;
