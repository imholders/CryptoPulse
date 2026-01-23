import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch(
    `https://newsapi.org/v2/everything?q=crypto&language=en&pageSize=1&apiKey=${process.env.NEWS_API_KEY}`
  );

  const data = await res.json();

  return NextResponse.json({
    title: data.articles?.[0]?.title ?? 'No crypto news today',
  });
}
