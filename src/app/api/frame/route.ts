export const runtime = "edge";

const DOMAIN = "https://crypto-pulse-one-alpha.vercel.app";

export async function GET() {
  return new Response(
    `<!DOCTYPE html>
<html>
  <head>
    <meta property="fc:frame" content="vNext" />
    <meta property="fc:frame:image" content="${DOMAIN}/splash.png" />
    <meta property="fc:frame:button:1" content="Vote 👍" />
    <meta property="fc:frame:post_url" content="${DOMAIN}/api/frame" />
    <meta property="og:image" content="${DOMAIN}/splash.png" />
  </head>
  <body></body>
</html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}
