import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crypto Pulse Mini App",
  description: "Crypto insights powered by Farcaster Mini Apps",
  openGraph: {
    title: "Crypto Pulse",
    description: "Crypto insights powered by Farcaster Mini Apps",
    url: "https://crypto-pulse-one-alpha.vercel.app/miniapp",
    siteName: "Crypto Pulse",
    images: [
      {
        url: "https://crypto-pulse-one-alpha.vercel.app/api/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Crypto Pulse Mini App"
      }
    ],
    type: "website"
  },
  other: {
    "fc:miniapp": "true"
  }
};

export default function MiniAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
