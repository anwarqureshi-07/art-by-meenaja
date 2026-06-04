"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-4xl font-serif mb-4">A Momentary Disruption</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        An unexpected turbulence has occurred. The studio is temporarily
        unavailable, but we are working to restore the space.
      </p>
      <div className="flex gap-4">
        <Button onClick={() => reset()} variant="outline">
          Try Again
        </Button>
        <Link href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
