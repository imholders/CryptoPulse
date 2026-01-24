import type { Metadata } from "next";

const DOMAIN = "https://crypto-pulse-one-alpha.vercel.app";

export const metadata: Metadata = {
  title: "CryptoPulse",
  description: "Vote & explore crypto sentiment",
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
    "fc:frame": "vNext",
    "fc:frame:image": `${DOMAIN}/splash.png`,
    "fc:frame:image:aspect_ratio": "1.91:1",
    "fc:frame:button:1": "Vote 👍",
    "fc:frame:post_url": `${DOMAIN}/api/frame-action`,
  },
};

export default function FramePage() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 24,
      }}
    >
      CryptoPulse Frame
    </div>
  );
}
