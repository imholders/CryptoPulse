import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch(
    `https://api.etherscan.io/api?module=gastracker&action=gasoracle&apikey=${process.env.ETHERSCAN_API_KEY}`
  );

  const data = await res.json();

  return NextResponse.json({
    gas: data.result?.ProposeGasPrice ?? 'N/A',
  });
}
