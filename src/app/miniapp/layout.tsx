import React from "react";

export default function MiniAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <head>
        {/* REQUIRED: Embed / Frame metadata */}
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="https://crypto-pulse-one-alpha.vercel.app/api/opengraph-image" />
        <meta property="fc:frame:button:1" content="Launch Mini App" />
        <meta
          property="fc:frame:button:1:action"
          content="link"
        />
        <meta
          property="fc:frame:button:1:target"
          content="https://crypto-pulse-one-alpha.vercel.app/miniapp"
        />

        {/* Optional but recommended */}
        <meta property="og:title" content="Crypto Pulse" />
        <meta
          property="og:description"
          content="Crypto insights powered by Farcaster Mini Apps"
        />
        <meta
          property="og:image"
          content="https://crypto-pulse-one-alpha.vercel.app/api/opengraph-image"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
