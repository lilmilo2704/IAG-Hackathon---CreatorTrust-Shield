import type { Metadata } from "next";

import { DemoProvider } from "@/lib/demo-store";

import "./globals.css";

export const metadata: Metadata = {
  title: "CreatorTrust Shield — Editorial Cyber Observatory",
  description:
    "Deterministic prototype: register content, fingerprint it, monitor public platforms, review threats, and report incidents. All results are simulated.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="mesh-bg" aria-hidden />
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
