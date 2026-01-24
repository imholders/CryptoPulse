"use client";

import { useEffect } from "react";
import { sdk } from "@farcaster/miniapp-sdk";

export default function MiniAppPage() {
  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Crypto Pulse</h1>
      <p>Crypto insights in Farcaster Mini App</p>
    </main>
  );
}
