import { NextResponse } from 'next/server';

const builders = [
  { username: 'vitalik' },
  { username: 'dwr' },
  { username: 'danromero' },
  { username: 'jessepollak' },
];

export async function GET() {
  const random =
    builders[Math.floor(Math.random() * builders.length)];

  return NextResponse.json(random);
}
