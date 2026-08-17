import { redirect } from "next/navigation";

import { LoginForm } from "@/modules/auth/presentation/components/login-form";

import { getCurrentAdminSession } from "@/modules/auth/presentation/server/session";

export default async function AdminLoginPage() {
  const session = await getCurrentAdminSession();

  if (session) {
    redirect("/adminphs/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <LoginForm />
    </main>
  );
}
