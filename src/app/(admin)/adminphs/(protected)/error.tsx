"use client";

import { useEffect } from "react";
import Link from "next/link";

import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

type AdminErrorProps = {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
};

export default function AdminError({ error, reset }: AdminErrorProps) {
  useEffect(() => {
    console.error("[ADMIN_ERROR_BOUNDARY]", error);
  }, [error]);

  return (
    <div className="flex min-h-[420px] items-center justify-center">
      <div className="w-full max-w-lg rounded-lg border bg-[var(--admin-surface)] p-6 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-full border">
          <AlertTriangle className="size-5" aria-hidden="true" />
        </div>

        <h1 className="mt-4 text-xl font-semibold">Wystąpił błąd</h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Nie udało się wyświetlić tej części panelu. Spróbuj ponownie.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={reset}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Spróbuj ponownie
          </Button>

          <Button variant="outline">
            <Link href="/adminphs/dashboard">Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
