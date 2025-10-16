import { NextApiRequest, NextApiResponse } from "next";
import { ProductCategoryProps } from "@/interfaces";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<
    ProductCategoryProps [] | { message: string; details?: string }
  >
) {
  // Ensure only GET Method are allowed for this endpoint
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Only Get Nethod is allowed" });
  }

  const FAKE_STORE_API_URL = `https://api.escuelajs.co/api/v1/categories`;

  try {
    const response = await fetch(FAKE_STORE_API_URL);
    if (!response.ok) {
      const errorData = await response.json();
      console.error(
        `FAKE STORE API error: ${response.status} - ${
          errorData.status_message || response.statusText
        }`
      );
      return res.status(response.status).json({
        message: `Failed to fetch from FAKE STORE: ${response.statusText}`,
        details: errorData,
      });
    }
    const data: ProductCategoryProps [] = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error in /api/category/categories:", error);
    res
      .status(500)
      .json({
        message: "Internal Server Error",
        details: (error as Error).message,
      });
  }
}