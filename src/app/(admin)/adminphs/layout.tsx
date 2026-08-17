import type { Metadata } from "next";

import { Roboto } from "next/font/google";

const adminFont = Roboto({
  subsets: ["latin", "latin-ext"],

  variable: "--font-admin",

  display: "swap",
});

export const metadata: Metadata = {
  title: "Admin Panel",

  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

type AdminLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className={`${adminFont.variable} theme-admin min-h-screen`}>
      {children}
    </div>
  );
}
