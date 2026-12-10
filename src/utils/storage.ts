import type { DemoMission, PersistedStage1State } from '../types/mission';
import { parseStoredState } from './missionLogic';

export const STORAGE_KEY = 'zerohour_stage1_state_v1';

export function loadStage1State(missions: DemoMission[]): PersistedStage1State {
  const validIds = missions.map((m) => m.id);
  const defaultId = missions[0].id;

  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { activeMissionId: defaultId, activeTab: 'scope' };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return parseStoredState(raw, validIds, defaultId);
  } catch {
    return { activeMissionId: defaultId, activeTab: 'scope' };
  }
}

export function saveStage1State(state: PersistedStage1State): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or storage restriction errors silently.
  }
}
