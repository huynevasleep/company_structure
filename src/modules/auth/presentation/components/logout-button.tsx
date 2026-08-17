"use client";

import { LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const { pending } = useFormStatus();

  const label = pending ? "Wylogowywanie..." : "Wyloguj się";

  return (
    <Button
      type="submit"
      variant="outline"
      size="sm"
      disabled={pending}
      aria-label={label}
    >
      <LogOut className="size-4" aria-hidden="true" />

      <span className="hidden sm:inline">{label}</span>

      <span className="sr-only sm:hidden">{label}</span>
    </Button>
  );
}
