import { AlertTriangle, Ban, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import type { DemoMission, ScopeItem, ShipReadiness } from '../types/mission';

interface ScopeTriageViewProps {
  mission: DemoMission;
  readiness: ShipReadiness;
}

export function ScopeTriageView({ mission, readiness }: ScopeTriageViewProps) {
  const lockedItems = mission.scopeItems.filter((item) => item.bucket === 'locked');
  const stretchItems = mission.scopeItems.filter((item) => item.bucket === 'stretch');
  const killItems = mission.scopeItems.filter((item) => item.bucket === 'kill');

  return (
    <section
      id="panel-scope"
      role="tabpanel"
      aria-labelledby="tab-scope"
      className="space-y-6"
    >
      {/* Mission Context Header Strip */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-1.5">
          <p className="text-xs font-medium text-slate-400">
            {mission.eventFormat} · {mission.roster.length}-Person Roster · Scope Triage Board
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl [text-wrap:balance]">
            {mission.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-400">{mission.problemSummary}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-800/70 pt-3 text-xs lg:border-t-0 lg:pt-0">
          <div>
            <span className="text-slate-400">Locked MVP </span>
            <span className="font-mono font-semibold text-emerald-400 tabular-nums">
              {readiness.doneCount}/{readiness.totalCount} done
            </span>
          </div>
          <span className="hidden text-slate-700 sm:inline" aria-hidden="true">
            ·
          </span>
          <div>
            <span className="text-slate-400">Stretch </span>
            <span className="font-mono font-semibold text-amber-400 tabular-nums">
              {stretchItems.length} gated
            </span>
          </div>
          <span className="hidden text-slate-700 sm:inline" aria-hidden="true">
            ·
          </span>
          <div>
            <span className="text-slate-400">Kill-List </span>
            <span className="font-mono font-semibold text-red-400 tabular-nums">
              {killItems.length} cut
            </span>
          </div>
        </div>
      </div>

      {/* 3-Column Scope Triage Board */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-start">
        {/* Column 1: Locked MVP */}
        <div
          data-testid="column-locked"
          className="rounded-lg border border-slate-800/90 bg-[#0D1320]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-emerald-300">
                  Locked MVP (Must-Ship)
                </h2>
                <p className="text-xs text-slate-400">Required to pass judging</p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-400 tabular-nums whitespace-nowrap">
              {readiness.doneCount}/{lockedItems.length}
            </span>
          </div>

          <ul className="space-y-3 p-4">
            {lockedItems.map((item) => (
              <LockedCard key={item.id} item={item} />
            ))}
          </ul>
        </div>

        {/* Column 2: Stretch */}
        <div
          data-testid="column-stretch"
          className="rounded-lg border border-slate-800/90 bg-[#0D1320]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-amber-300">
                  Stretch (Only if Early)
                </h2>
                <p className="text-xs text-slate-400">Touch only after MVP works</p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums whitespace-nowrap">
              {stretchItems.length} items
            </span>
          </div>

          <ul className="space-y-3 p-4">
            {stretchItems.map((item) => (
              <StretchCard key={item.id} item={item} />
            ))}
          </ul>
        </div>

        {/* Column 3: Kill-List */}
        <div
          data-testid="column-kill"
          className="rounded-lg border border-red-900/50 bg-[#0D1320]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-red-900/40 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <Ban className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-red-300">
                  Kill-List (Cut Immediately)
                </h2>
                <p className="text-xs text-slate-400">Time traps eliminated upfront</p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-red-400 tabular-nums whitespace-nowrap">
              {killItems.length} cut
            </span>
          </div>

          <ul className="space-y-3 p-4">
            {killItems.map((item) => (
              <KillCard key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function LockedCard({ item }: { item: ScopeItem }) {
  const isDone = Boolean(item.done);

  return (
    <li
      className={`rounded-md border p-3.5 transition-colors ${
        isDone
          ? 'border-emerald-500/30 bg-[#101A24]'
          : 'border-slate-800 bg-[#121927]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-1.5 font-medium ${
            isDone ? 'text-emerald-400' : 'text-slate-400'
          }`}
        >
          {isDone ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Circle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{isDone ? 'Complete' : 'In Progress'}</span>
        </span>
        <span className="font-mono text-slate-400 tabular-nums">{item.estimatedHours}</span>
      </div>

      <h3
        className={`mt-2 text-sm font-semibold leading-snug ${
          isDone ? 'text-slate-200' : 'text-slate-50'
        }`}
      >
        {item.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.description}</p>

      <div className="mt-3 border-t border-slate-800/80 pt-2.5 text-xs text-slate-400">
        Owner: <span className="font-medium text-slate-200">{item.ownerName}</span>
      </div>
    </li>
  );
}

function StretchCard({ item }: { item: ScopeItem }) {
  return (
    <li className="rounded-md border border-slate-800 bg-[#121927] p-3.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-amber-400">Gated Stretch</span>
        <span className="font-mono text-slate-400 tabular-nums">{item.estimatedHours}</span>
      </div>

      <h3 className="mt-2 text-sm font-semibold leading-snug text-slate-100">{item.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.description}</p>

      {item.stretchGate && (
        <p className="mt-3 rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-2 text-xs leading-relaxed text-amber-200/90">
          {item.stretchGate}
        </p>
      )}

      <div className="mt-3 border-t border-slate-800/80 pt-2.5 text-xs text-slate-400">
        Owner: <span className="font-medium text-slate-200">{item.ownerName}</span>
      </div>
    </li>
  );
}

function KillCard({ item }: { item: ScopeItem }) {
  return (
    <li className="rounded-md border border-red-900/50 bg-[#141722] p-3.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-red-400">Cut from Scope</span>
        <span className="font-mono text-red-300/90 tabular-nums">{item.estimatedHours}</span>
      </div>

      <h3 className="mt-2 text-sm font-semibold leading-snug text-slate-200 line-through decoration-red-500/60">
        {item.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.description}</p>

      {item.trapReason && (
        <div className="mt-3 rounded border border-red-500/30 bg-red-950/35 p-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-red-300">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
            <span>Trap Warning</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-red-100/90">{item.trapReason}</p>
        </div>
      )}
    </li>
  );
}
