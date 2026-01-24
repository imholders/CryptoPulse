import type { Metadata } from "next";

const DOMAIN = "https://crypto-pulse-one-alpha.vercel.app";

export const metadata: Metadata = {
  title: "CryptoPulse Mini App",
  description: "CryptoPulse Farcaster Mini App",
  openGraph: {
    title: "CryptoPulse",
    description: "Vote & explore crypto sentiment",
    images: [
      {
        url: `${DOMAIN}/splash.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
  other: {
    "fc:miniapp": "v1",
  },
};

export default function MiniAppPage() {
  return <div>CryptoPulse Mini App</div>;
}
