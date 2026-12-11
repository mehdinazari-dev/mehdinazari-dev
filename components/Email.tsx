"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

/**
 * The address is assembled in the browser rather than written into the HTML,
 * so the usual address-harvesting crawlers find nothing to take. Visitors with
 * JavaScript off still get LinkedIn, which is alongside this everywhere it is used.
 */
export default function Email({ className }: { className?: string }) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    setAddress(SITE.mailUser + String.fromCharCode(64) + SITE.mailDomain);
  }, []);

  if (!address) return null;

  return (
    <a className={className} href={`mailto:${address}`}>
      {address}
    </a>
  );
}
