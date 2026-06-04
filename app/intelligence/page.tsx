"use client";

import { AppShell } from "@/components/app-shell";
import { candidates } from "@/lib/data/mock-data";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const trend = [
  { week: "W1", applicants: 180, interviews: 44, offers: 10 },
  { week: "W2", applicants: 224, interviews: 52, offers: 13 },
  { week: "W3", applicants: 260, interviews: 67, offers: 18 },
  { week: "W4", applicants: 301, interviews: 73, offers: 21 }
];

export default function IntelligencePage() {
  const avg = Math.round(candidates.reduce((sum, candidate) => sum + candidate.scores.hiring, 0) / candidates.length);
  const metrics = [
    ["Applicants", "1,284", "+12%"],
    ["Interviews", "236", "+8%"],
    ["Offers", "42", "+3%"],
    ["Average score", `${avg}%`, "-1%"]
  ];
  return (
    <AppShell>
      <section className="workspace grid min-h-[calc(100vh-6rem)] grid-rows-[auto_1fr]">
        <header className="grid gap-4 border-b border-slate-800 p-4 lg:grid-cols-[1fr_520px]">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Hiring intelligence</div>
            <h1 className="mt-1 text-2xl font-semibold">Funnel operations console</h1>
            <p className="mt-2 text-sm text-slate-400">Trend analysis, forecast pressure, and quality signals in one workspace.</p>
          </div>
          <div className="grid grid-cols-4 divide-x divide-slate-800 border border-slate-800">
            {metrics.map(([label, value, delta]) => (
              <div key={label} className="px-3 py-3">
                <div className="font-mono text-lg text-slate-100">{value}</div>
                <div className="mt-1 truncate text-xs text-slate-500">{label}</div>
                <div className="mt-2 font-mono text-xs text-slate-500">{delta}</div>
              </div>
            ))}
          </div>
        </header>
        <div className="grid min-h-0 lg:grid-cols-[1fr_360px]">
        <main className="border-b border-slate-800 p-4 lg:border-b-0 lg:border-r">
          <h2 className="mb-4 font-medium">Hiring funnel trend</h2>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={trend}>
              <CartesianGrid stroke="#263142" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#0e141f", border: "1px solid #263142" }} />
              <Area dataKey="applicants" stroke="#d7dde8" fill="#d7dde8" fillOpacity={0.08} />
              <Area dataKey="interviews" stroke="#14B8A6" fill="#14B8A6" fillOpacity={0.12} />
            </AreaChart>
          </ResponsiveContainer>
        </main>
        <aside className="p-4">
          <h2 className="mb-4 font-medium">Recommendation distribution</h2>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={[
              { name: "Strong", value: 12 },
              { name: "Hire", value: 21 },
              { name: "Maybe", value: 11 },
              { name: "Reject", value: 6 }
            ]}>
              <CartesianGrid stroke="#263142" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#0e141f", border: "1px solid #263142" }} />
              <Bar dataKey="value" fill="#d7dde8" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 divide-y divide-slate-800 border border-slate-800 text-sm">
            {["Offer acceptance forecast stable", "Panel capacity constrained on Thursdays", "Risk score trending down"].map((item) => (
              <div key={item} className="px-3 py-3 text-slate-400">{item}</div>
            ))}
          </div>
        </aside>
        </div>
      </section>
    </AppShell>
  );
}
