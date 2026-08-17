import { Inter } from "next/font/google";

const publicFont = Inter({
  subsets: ["latin", "latin-ext"],

  variable: "--font-public",

  display: "swap",
});

type PublicLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className={`${publicFont.variable} theme-public min-h-screen`}>
      {children}
    </div>
  );
}
