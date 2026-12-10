import { Clock, Users } from 'lucide-react';
import type { DemoMission, Teammate } from '../types/mission';

interface TeamTimelineViewProps {
  mission: DemoMission;
}

export function TeamTimelineView({ mission }: TeamTimelineViewProps) {
  const teammateById = new Map<string, Teammate>(
    mission.roster.map((member) => [member.id, member]),
  );

  const taskGridCols =
    mission.roster.length >= 4
      ? 'lg:grid-cols-4'
      : mission.roster.length === 3
        ? 'lg:grid-cols-3'
        : 'lg:grid-cols-2';

  return (
    <section
      id="panel-timeline"
      role="tabpanel"
      aria-labelledby="tab-timeline"
      className="space-y-7"
    >
      {/* Teammate Strip */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Parallel Execution Plan · {mission.durationHours}h Sprint
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
              Team Timeline & Parallel Workstreams
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Users className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span className="font-mono tabular-nums text-slate-200">
              {mission.roster.length} teammates
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-slate-200">
              {mission.phases.length} phases
            </span>
          </div>
        </div>

        <div
          data-testid="teammate-strip"
          className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${taskGridCols}`}
        >
          {mission.roster.map((member) => (
            <div
              key={member.id}
              className="rounded-lg border border-slate-800/90 bg-[#0F1522] p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-[#151E30] font-mono text-xs font-semibold text-emerald-300">
                  {member.initials}
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold text-slate-100">
                    {member.name}
                  </h2>
                  <p className="truncate text-xs text-slate-400">{member.roleFocus}</p>
                </div>
              </div>
              <p className="mt-3 border-t border-slate-800/80 pt-2.5 text-xs text-slate-300">
                {member.skills.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Time-Boxed Phases */}
      <div className="space-y-4">
        {mission.phases.map((phase) => {
          const isFreezePhase = phase.order === 4;

          return (
            <div
              key={phase.id}
              data-testid={`timeline-phase-${phase.order}`}
              className="rounded-lg border border-slate-800/90 bg-[#0D1320]"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-slate-800/90 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isFreezePhase ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      Phase 0{phase.order}
                    </span>
                    <h2 className="text-base font-semibold text-slate-100">{phase.name}</h2>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">{phase.objective}</p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 self-start rounded border border-slate-800 bg-[#121927] px-2.5 py-1 sm:self-center">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold text-slate-200 tabular-nums whitespace-nowrap">
                    {phase.windowLabel}
                  </span>
                </div>
              </div>

              <div className={`grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5 ${taskGridCols}`}>
                {phase.tasks.map((task) => {
                  const teammate = teammateById.get(task.teammateId);

                  return (
                    <div
                      key={task.id}
                      className="flex flex-col justify-between rounded-md border border-slate-800 bg-[#121927] p-3.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-200">
                            {teammate?.name ?? task.teammateId}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            {task.hoursLabel}
                          </span>
                        </div>
                        {teammate && (
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {teammate.skills[0]}
                          </p>
                        )}
                        <h3 className="mt-2.5 text-sm font-medium leading-snug text-slate-100">
                          {task.title}
                        </h3>
                      </div>

                      <div className="mt-3 border-t border-slate-800/80 pt-2.5 text-xs leading-relaxed text-slate-400">
                        Deliverable:{' '}
                        <span className="text-slate-300">{task.deliverable}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
