'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [news, setNews] = useState<any>(null);
  const [gas, setGas] = useState<string>('');
  const [builder, setBuilder] = useState<any>(null);
  const [vote, setVote] = useState<any>(null);

  useEffect(() => {
    fetch('/api/news').then(r => r.json()).then(setNews);
    fetch('/api/eth').then(r => r.json()).then(d => setGas(d.gas));
    fetch('/api/builder').then(r => r.json()).then(setBuilder);
    fetch('/api/vote').then(r => r.json()).then(setVote);
  }, []);

  const sendVote = async (type: 'bullish' | 'bearish') => {
    await fetch('/api/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type }),
    });

    const res = await fetch('/api/vote');
    setVote(await res.json());
  };

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Crypto Pulse</h1>

      {news && <p>📰 {news.title}</p>}
      {gas && <p>⛽ ETH Gas: {gas} gwei</p>}
      {builder && <p>👤 Builder Highlight: @{builder.username}</p>}

      <div className="flex gap-3">
        <button
          onClick={() => sendVote('bullish')}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          🚀 Bullish
        </button>

        <button
          onClick={() => sendVote('bearish')}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          🐻 Bearish
        </button>
      </div>

      {vote && (
        <p className="text-sm">
          Results — Bullish: {vote.bullish} | Bearish: {vote.bearish}
        </p>
      )}
    </main>
  );
}
