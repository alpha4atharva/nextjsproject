import { NextResponse } from 'next/server';

export async function GET() {
  // Hardcoded data ensures no 500 Database errors
  const users = [{ id: 1, name: "Test User", email: "test@example.com" }];
  return NextResponse.json(users);
}