import { NextResponse } from 'next/server';

export async function GET() {
      return new NextResponse(
            `
            <!DOCTYPE html>
            <html>
            <head>
              <meta property="fc:frame" content="vNext" />
                <meta property="fc:frame:image" content="https://yourdomain.com/og.png" />
                  <meta property="fc:frame:button:1" content="🚀 Bullish" />
                    <meta property="fc:frame:button:2" content="🐻 Bearish" />
                      <meta property="fc:frame:post_url" content="https://yourdomain.com/api/vote" />
                      </head>
                      </html>
                      `,
                          { headers: { 'Content-Type': 'text/html' } }
      );
}
      )
}