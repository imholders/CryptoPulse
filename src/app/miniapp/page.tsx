"use client";

import { useEffect } from "react";
import { sdk } from "@farcaster/miniapp-sdk";

export default function MiniAppPage() {
  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>CryptoPulse Mini App</h1>
      <p>Mini App is ready 🚀</p>
    </div>
  );
}
