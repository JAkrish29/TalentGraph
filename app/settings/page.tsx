import { AppShell } from "@/components/app-shell";
import { ActionButton } from "@/components/action-button";

export default function SettingsPage() {
  const rows = [
    ["AI Provider", process.env.AI_PROVIDER ?? "mock", "Mock, OpenAI, Anthropic"],
    ["Voice Provider", process.env.VOICE_PROVIDER ?? "mock", "Mock, Deepgram, AssemblyAI"],
    ["Application Mode", process.env.NEXT_PUBLIC_APP_MODE ?? "mock", "No API keys required"],
    ["Audit Logging", "enabled", "Human review actions are traceable"]
  ];

  return (
    <AppShell>
      <section className="workspace min-h-[calc(100vh-6rem)]">
        <header className="border-b border-slate-800 p-4">
          <div className="text-xs uppercase tracking-[0.18em] text-slate-500">System registry</div>
          <h1 className="mt-1 text-2xl font-semibold">Provider and governance settings</h1>
          <p className="mt-2 text-sm text-slate-400">Operational configuration shown as a registry for review and change control.</p>
        </header>
        <div className="grid grid-cols-[0.7fr_0.5fr_1fr_120px] border-b border-slate-800 px-4 py-2 text-xs uppercase tracking-[0.14em] text-slate-600">
          <span>Setting</span>
          <span>Value</span>
          <span>Scope</span>
          <span>Control</span>
        </div>
        {rows.map(([label, value, detail]) => (
          <div key={label} className="row-hover grid grid-cols-[0.7fr_0.5fr_1fr_120px] items-center border-b border-slate-800 px-4 py-4 text-sm">
            <div className="font-medium text-slate-200">{label}</div>
            <div className="font-mono text-slate-300">{value}</div>
            <div className="text-slate-500">{detail}</div>
            <ActionButton label="Review" successLabel="Reviewed" className="border-slate-700 text-xs text-slate-300" />
          </div>
        ))}
      </section>
    </AppShell>
  );
}
