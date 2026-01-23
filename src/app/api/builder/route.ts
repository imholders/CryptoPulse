import { NextResponse } from 'next/server';

export async function GET() {
      const res = await fetch(
            'https://api.talentprotocol.com/api/v2/users?limit=10&sort=score',
                {
                          headers: {
                                    Authorization: `Bearer ${process.env.TALENT_PROTOCOL_API_KEY}`,
                          },
                }
      );

        if (!res.ok) {
                return NextResponse.json({ username: 'unknown' });
        }

          const data = await res.json();

            const users = data?.data ?? [];
              const random = users[Math.floor(Math.random() * users.length)];

                return NextResponse.json({
                        username: random?.username ?? 'anonymous',
                            score: random?.score ?? 0,
                });
}
