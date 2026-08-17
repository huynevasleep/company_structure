"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

type AdminSessionExpiryGuardProps = {
  expiresAt: string;
};

export function AdminSessionExpiryGuard({
  expiresAt,
}: AdminSessionExpiryGuardProps) {
  const router = useRouter();

  useEffect(() => {
    const expirationTime = new Date(expiresAt).getTime();

    if (Number.isNaN(expirationTime)) {
      return;
    }

    const redirectToLogin = () => {
      router.replace("/adminphs");

      router.refresh();
    };

    const remainingTime = expirationTime - Date.now();

    if (remainingTime <= 0) {
      redirectToLogin();
      return;
    }

    const timer = window.setTimeout(redirectToLogin, remainingTime + 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, [expiresAt, router]);

  return null;
}
