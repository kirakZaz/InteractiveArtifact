import type { GameState, DecisionOption, Metric, TeamMember } from '../types/game';

const clampValue = (value: number, minimum: number, maximum: number): number =>
  Math.min(maximum, Math.max(minimum, value));

const applyMetricDelta = (
  metrics: ReadonlyArray<Metric>,
  metricId: string,
  delta: number,
): ReadonlyArray<Metric> =>
  metrics.map((metric) =>
    metric.id === metricId
      ? { ...metric, value: clampValue(metric.value + delta, 0, 100) }
      : metric,
  );

const applyTeamEffects = (
  team: ReadonlyArray<TeamMember>,
  option: DecisionOption,
): ReadonlyArray<TeamMember> =>
  team.map((member) => {
    const effect = option.teamEffects.find(
      (teamEffect) => teamEffect.teamMemberId === member.id,
    );
    if (!effect) return member;

    const newBurnout = clampValue(member.burnoutLevel + effect.burnoutDelta, 0, 100);
    return {
      ...member,
      burnoutLevel: newBurnout,
      isStillEmployed: newBurnout < 100,
      privateOutcomeLog: [...member.privateOutcomeLog, effect.logEntry],
    };
  });

export const applyDecisionEffects = (
  state: GameState,
  option: DecisionOption,
): GameState => {
  let updatedMetrics = state.studioMetrics;

  const effectKeys = Object.keys(option.studioEffects) as ReadonlyArray<
    keyof typeof option.studioEffects
  >;

  for (const key of effectKeys) {
    const delta = option.studioEffects[key];
    if (delta !== undefined) {
      updatedMetrics = applyMetricDelta(updatedMetrics, key, delta);
    }
  }

  const updatedTeam = applyTeamEffects(state.team, option);

  return {
    ...state,
    studioMetrics: updatedMetrics,
    team: updatedTeam,
  };
};
