export async function GET(request: Request) {
  const paymentsStatus = {
    message: "Payment status retrieved successfully",
    status: "success",
  };
  return new Response(JSON.stringify(paymentsStatus), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
