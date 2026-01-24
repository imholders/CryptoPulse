"use client";

import { useEffect } from "react";
import { sdk } from "@farcaster/miniapp-sdk";

export default function MiniApp() {
  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Crypto Pulse</h1>
      <p>Mini App is ready</p>
    </main>
  );
}
