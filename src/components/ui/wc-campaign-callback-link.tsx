"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { wcCallbackHref } from "@/lib/wc-campaign-callback";

export function WcCampaignCallbackLink() {
  const [href, setHref] = useState("/kontakt");
  useEffect(() => {
    setHref(wcCallbackHref(window.location.search));
  }, []);

  return (
    <Link href={href} prefetch={false} className="flex-1">
      <span className="w-full h-14 text-lg font-semibold border-2 border-white/30 text-white hover:bg-white/10 rounded-xl transition-colors flex items-center justify-center">
        Rückruf anfordern
      </span>
    </Link>
  );
}
