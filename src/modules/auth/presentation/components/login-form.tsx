"use client";

import { useActionState } from "react";
import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { loginAdminAction } from "../actions/login.action";

import { initialLoginActionState } from "../actions/login-action-state";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAdminAction,
    initialLoginActionState,
  );

  const usernameError = state.fieldErrors?.username?.[0];

  const passwordError = state.fieldErrors?.password?.[0];

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          <ShieldCheck className="size-5" aria-hidden="true" />

          <CardTitle>Panel administratora</CardTitle>
        </div>

        <CardDescription>Zaloguj się, aby zarządzać stroną.</CardDescription>
      </CardHeader>

      <CardContent>
        <form action={formAction} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username">Login</Label>

            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              maxLength={100}
              disabled={pending}
              required
            />

            {usernameError ? (
              <p className="text-sm text-destructive">{usernameError}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Hasło</Label>

            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              maxLength={128}
              disabled={pending}
              required
            />

            {passwordError ? (
              <p className="text-sm text-destructive">{passwordError}</p>
            ) : null}
          </div>

          {state.message ? (
            <p
              role="alert"
              aria-live="polite"
              className="text-sm text-destructive"
            >
              {state.message}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Logowanie..." : "Zaloguj się"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
