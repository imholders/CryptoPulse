import { NextResponse } from 'next/server';

let bullish = 0;
let bearish = 0;

export async function GET() {
  return NextResponse.json({ bullish, bearish });
}

export async function POST(req: Request) {
  const { type } = await req.json();

  if (type === 'bullish') bullish++;
  if (type === 'bearish') bearish++;

  return NextResponse.json({ ok: true });
}
