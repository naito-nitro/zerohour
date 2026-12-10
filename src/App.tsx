import { useEffect, useMemo, useState } from 'react';
import { CrisisRecoveryView } from './components/CrisisRecoveryView';
import { MissionSetupView } from './components/MissionSetupView';
import { ScopeTriageView } from './components/ScopeTriageView';
import { TeamTimelineView } from './components/TeamTimelineView';
import { TopStatusBar } from './components/TopStatusBar';
import { WorkspaceTabs } from './components/WorkspaceTabs';
import { DEMO_MISSIONS } from './data/demoMissions';
import type { PersistedStage1State, WorkspaceTab } from './types/mission';
import { calculateShipReadiness, getMissionById } from './utils/missionLogic';
import { loadStage1State, saveStage1State } from './utils/storage';

export default function App() {
  const [state, setState] = useState<PersistedStage1State>(() =>
    loadStage1State(DEMO_MISSIONS),
  );

  useEffect(() => {
    saveStage1State(state);
  }, [state]);

  const activeMission = useMemo(
    () => getMissionById(DEMO_MISSIONS, state.activeMissionId),
    [state.activeMissionId],
  );

  const readiness = useMemo(
    () => calculateShipReadiness(activeMission.scopeItems),
    [activeMission],
  );

  const handleSelectMission = (missionId: string) => {
    setState((prev) => ({ ...prev, activeMissionId: missionId }));
  };

  const handleSelectTab = (tab: WorkspaceTab) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
  };

  const handleTriggerPanic = () => {
    setState((prev) => ({ ...prev, activeTab: 'crisis' }));
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100">
      <TopStatusBar
        missions={DEMO_MISSIONS}
        activeMission={activeMission}
        readiness={readiness}
        isCrisisActive={state.activeTab === 'crisis'}
        onSelectMission={handleSelectMission}
        onTriggerPanic={handleTriggerPanic}
      />

      <WorkspaceTabs activeTab={state.activeTab} onSelectTab={handleSelectTab} />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8">
        {state.activeTab === 'scope' && (
          <ScopeTriageView mission={activeMission} readiness={readiness} />
        )}
        {state.activeTab === 'timeline' && (
          <TeamTimelineView mission={activeMission} />
        )}
        {state.activeTab === 'setup' && (
          <MissionSetupView
            missions={DEMO_MISSIONS}
            activeMission={activeMission}
            onSelectMission={handleSelectMission}
          />
        )}
        {state.activeTab === 'crisis' && (
          <CrisisRecoveryView
            mission={activeMission}
            readiness={readiness}
            onReturnToScope={() => handleSelectTab('scope')}
          />
        )}
      </main>
    </div>
  );
}
