import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://api.example.com/data');
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    // If the server is down, this code runs instead of crashing the app
    console.error("Fetch failed:", error);
    return Response.json({ error: "Service Unavailable" }, { status: 503 });
  }
}

// Temporary local array for your assessment
let users = [{ id: 1, name: "Atharva", email: "atharva@gmail.com" }];

export async function POST(request: Request) {
  try {
    // 1. Await the incoming data from the frontend
    const body = await request.json(); 

    // 2. Create a new object (simulating a database save)
    const newUser = {
      id: users.length + 1,
      name: body.name,
      email: body.email
    };

    users.push(newUser);

    // 3. Return the newly created user with a 201 "Created" status
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  const data = await request.json();
  // Logic to find user by ID and update their info
  return Response.json({ message: "User updated!" });
}

export async function DELETE() {
  // Logic to remove the user from your database
  return Response.json({ message: "User deleted successfully" });
}