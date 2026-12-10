import type {
  DemoMission,
  PersistedStage1State,
  ScopeItem,
  ShipReadiness,
  WorkspaceTab,
} from '../types/mission';

export const VALID_TABS: readonly WorkspaceTab[] = [
  'scope',
  'timeline',
  'setup',
  'crisis',
] as const;

export function calculateShipReadiness(scopeItems: ScopeItem[]): ShipReadiness {
  const lockedItems = scopeItems.filter((item) => item.bucket === 'locked');
  const totalCount = lockedItems.length;
  const doneCount = lockedItems.filter((item) => Boolean(item.done)).length;

  if (totalCount === 0) {
    return {
      doneCount: 0,
      totalCount: 0,
      percentage: 0,
      level: 'critical',
      label: 'No MVP Locked',
    };
  }

  const percentage = Math.round((doneCount / totalCount) * 100);

  if (percentage >= 60) {
    return {
      doneCount,
      totalCount,
      percentage,
      level: 'healthy',
      label: 'On Track',
    };
  }

  if (percentage >= 30) {
    return {
      doneCount,
      totalCount,
      percentage,
      level: 'caution',
      label: 'In Build',
    };
  }

  return {
    doneCount,
    totalCount,
    percentage,
    level: 'critical',
    label: 'At Risk',
  };
}

export function formatCountdown(durationHours: number): string {
  const safeHours = Math.max(0, Math.floor(durationHours));
  const hh = String(safeHours).padStart(2, '0');
  return `${hh}:00:00`;
}

export function getMissionById(
  missions: DemoMission[],
  id: string | null | undefined,
): DemoMission {
  const found = missions.find((mission) => mission.id === id);
  return found ?? missions[0];
}

export function isValidTab(value: unknown): value is WorkspaceTab {
  return typeof value === 'string' && (VALID_TABS as readonly string[]).includes(value);
}

export function parseStoredState(
  rawJson: string | null,
  validMissionIds: string[],
  defaultMissionId: string,
): PersistedStage1State {
  const fallback: PersistedStage1State = {
    activeMissionId: defaultMissionId,
    activeTab: 'scope',
  };

  if (!rawJson) {
    return fallback;
  }

  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object') {
      return fallback;
    }

    const record = parsed as Record<string, unknown>;
    const missionId =
      typeof record.activeMissionId === 'string' &&
      validMissionIds.includes(record.activeMissionId)
        ? record.activeMissionId
        : defaultMissionId;

    const activeTab: WorkspaceTab = isValidTab(record.activeTab)
      ? record.activeTab
      : 'scope';

    return {
      activeMissionId: missionId,
      activeTab,
    };
  } catch {
    return fallback;
  }
}
