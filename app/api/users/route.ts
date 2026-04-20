export async function GET(request: Request) {
  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.doe@example.com",
    },
  ];
  return new Response(JSON.stringify(users), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export async function POST(request: Request) {
  const data = await request.json();
  const { name, email } = data;
  const newUser = {
    id: Math.floor(Math.random() * 1000) + 1,
    name: name,
    email: email,
  };
  return new Response(JSON.stringify(newUser), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
