import type { Metadata } from "next";

import { HealthStatus } from "@/components/health-status";
import { Sidebar } from "@/components/sidebar";

import "./globals.css";

export const metadata: Metadata = {
  title: "CreatorTrust Shield",
  description: "Deepfake protection and cyber liability insurance prototype for content creators.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen lg:pl-72">
          <Sidebar />
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur lg:px-9">
            <span className="text-sm font-semibold text-slate-700">AI identity protection + cyber liability</span>
            <HealthStatus />
          </header>
          <main className="p-5 lg:p-9">{children}</main>
        </div>
      </body>
    </html>
  );
}
