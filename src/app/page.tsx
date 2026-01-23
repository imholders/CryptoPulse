'use client';

import { useEffect, useState } from 'react';

export default function Home() {
      const [news, setNews] = useState<any>();
        const [gas, setGas] = useState('');
          const [builder, setBuilder] = useState<any>();
            const [vote, setVote] = useState<any>();

              const load = async () => {
                    setNews(await (await fetch('/api/news')).json());
                        setGas((await (await fetch('/api/eth')).json()).gas);
                            setBuilder(await (await fetch('/api/builder')).json());
                                setVote(await (await fetch('/api/vote')).json());
              };

                useEffect(() => {
                        load();
                }, []);

                  const voteNow = async (type: string) => {
                        await fetch('/api/vote', {
                                  method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                              body: JSON.stringify({ type }),
                        });
                            load();
                  };

                    return (
                            <main className="max-w-md mx-auto p-6 space-y-6">
                                  <h1 className="text-3xl font-bold">Crypto Pulse</h1>

                                        <div className="bg-zinc-900 p-4 rounded">
                                                📰 {news?.title}
                                                      </div>

                                                            <div className="bg-zinc-900 p-4 rounded">
                                                                    ⛽ ETH Gas: <b>{gas}</b> gwei
                                                                          </div>

                                                                                <div className="bg-zinc-900 p-4 rounded">
                                                                                        👤 Builder: @{builder?.username}  
                                                                                                <div className="text-xs opacity-70">
                                                                                                          Score: {builder?.score}
                                                                                                                  </div>
                                                                                                                        </div>

                                                                                                                              <div className="flex gap-3">
                                                                                                                                      <button
                                                                                                                                                onClick={() => voteNow('bullish')}
                                                                                                                                                          className="flex-1 bg-green-600 py-2 rounded"
                                                                                                                                                                  >
                                                                                                                                                                            🚀 Bullish
                                                                                                                                                                                    </button>
                                                                                                                                                                                            <button
                                                                                                                                                                                                      onClick={() => voteNow('bearish')}
                                                                                                                                                                                                                className="flex-1 bg-red-600 py-2 rounded"
                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                  🐻 Bearish
                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                                </div>

                                                                                                                                                                                                                                                      <div className="text-sm text-center opacity-80">
                                                                                                                                                                                                                                                              Bullish: {vote?.bullish} | Bearish: {vote?.bearish}
                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                        </main>
                    );
}
