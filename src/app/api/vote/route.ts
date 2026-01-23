import { NextResponse } from 'next/server';
import { readVotes, writeVotes } from './store';

export async function GET() {
      return NextResponse.json(readVotes());
}

export async function POST(req: Request) {
      const { type } = await req.json();
        const votes = readVotes();

          if (type === 'bullish') votes.bullish++;
            if (type === 'bearish') votes.bearish++;

              writeVotes(votes);

                return NextResponse.json(votes);
}
