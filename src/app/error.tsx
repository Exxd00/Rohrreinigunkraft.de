"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import ErrorRecovery from "@/components/ui/error-recovery";

export default function PageError({ reset }: { reset: () => void }) {
  const router = useRouter();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return <ErrorRecovery retry={retry} />;
}
