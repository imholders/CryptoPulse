import { NextRequest } from "next/server";

const DOMAIN = "https://crypto-pulse-one-alpha.vercel.app";

export async function GET() {
  const html = `
<!DOCTYPE html>
<html>
  <head>
    <meta property="fc:frame" content="vNext" />

    <!-- Frame Image -->
    <meta property="fc:frame:image" content="${DOMAIN}/splash.png" />

    <!-- Button -->
    <meta property="fc:frame:button:1" content="Vote 👍" />

    <!-- POST Target -->
    <meta property="fc:frame:post_url" content="${DOMAIN}/api/frame" />

    <!-- OG fallback -->
    <meta property="og:title" content="CryptoPulse" />
    <meta property="og:image" content="${DOMAIN}/splash.png" />
  </head>
  <body></body>
</html>
`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const fid = body?.untrustedData?.fid;
  const buttonIndex = body?.untrustedData?.buttonIndex;

  console.log("Frame interaction:", { fid, buttonIndex });

  const html = `
<!DOCTYPE html>
<html>
  <head>
    <meta property="fc:frame" content="vNext" />

    <!-- Success Image -->
    <meta property="fc:frame:image" content="${DOMAIN}/icon.png" />

    <meta property="fc:frame:button:1" content="Thanks ✅" />
    <meta property="fc:frame:post_url" content="${DOMAIN}/api/frame" />
  </head>
  <body></body>
</html>
`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
