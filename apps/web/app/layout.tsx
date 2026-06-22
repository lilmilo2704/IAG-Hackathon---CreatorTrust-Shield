import type { Metadata } from "next";

import { HealthStatus } from "@/components/health-status";
import { Sidebar } from "@/components/sidebar";

import "./globals.css";

export const metadata: Metadata = {
  title: "CreatorTrust Shield",
  description: "Deepfake protection and cyber liability insurance prototype for content creators.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-100 pb-20 lg:pb-0 lg:pl-72">
          <Sidebar />
          <header className="sticky top-0 z-20 hidden h-16 items-center justify-between border-b border-slate-200 bg-white/92 px-8 backdrop-blur lg:flex">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">CreatorTrust Shield</div>
              <div className="text-sm font-semibold text-slate-800">Registry-led AI identity protection and cyber liability workflow</div>
            </div>
            <HealthStatus />
          </header>
          <main className="p-4 md:p-6 lg:p-8 xl:p-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
