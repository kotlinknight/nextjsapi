import { NextRequest } from "next/server";
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query") || "";
  const response = `You searched for: ${query}`;
  return new Response(JSON.stringify({ message: response }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
