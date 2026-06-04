"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BriefcaseBusiness, Command, FileText, Mic2, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/pipeline", label: "Talent Pipeline", icon: Users },
  { href: "/candidate/cand-01", label: "Candidate Workspace", icon: BriefcaseBusiness },
  { href: "/interview", label: "AI Interview Studio", icon: Mic2 },
  { href: "/intelligence", label: "Hiring Intelligence", icon: BarChart3 },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#080b12] text-slate-100">
      <nav
        aria-label="Primary navigation"
        className="sticky top-0 z-20 border-b border-slate-800 bg-[#080b12]/95 px-4 py-2"
      >
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-3">
        <Link href="/" className="flex min-w-fit items-center gap-3 px-1">
          <span className="grid size-8 place-items-center border border-slate-700 bg-slate-950 text-xs font-semibold">HM</span>
          <span>
            <span className="block text-sm font-semibold leading-4">HireMind AI</span>
            <span className="block text-[11px] text-slate-500">Recruiting operations workspace</span>
          </span>
        </Link>
        <div className="flex max-w-full flex-1 items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
          {nav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring flex h-9 items-center gap-2 border border-transparent px-3 text-sm text-slate-400 transition hover:border-slate-700 hover:bg-slate-900 hover:text-slate-100",
                  active && "border-slate-700 bg-slate-900 text-white"
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setCommandOpen((open) => !open)}
          aria-expanded={commandOpen}
          className="focus-ring hidden h-9 items-center gap-2 border border-slate-700 bg-slate-950 px-3 text-xs text-slate-300 md:flex"
        >
          <Command className="size-3.5" />
          Command
          <span className="text-slate-600">Ctrl K</span>
        </button>
        <div className="border border-slate-700 px-3 py-2 text-xs text-slate-400" aria-label="Application mode">
          Mock Mode
        </div>
        </div>
      </nav>
      {commandOpen && (
        <div role="dialog" aria-label="Command palette" className="fixed left-1/2 top-16 z-30 w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 border border-slate-700 bg-[#0b1018] p-3 shadow-2xl">
          <div className="border-b border-slate-800 px-2 pb-2 text-xs uppercase tracking-[0.18em] text-slate-500">Command palette</div>
          <div className="divide-y divide-slate-800">
            {nav.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href} className="row-hover block px-2 py-3 text-sm" onClick={() => setCommandOpen(false)}>
                Open {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
      <div className="mx-auto max-w-[1600px] px-4 py-4">{children}</div>
    </main>
  );
}
