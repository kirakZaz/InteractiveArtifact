import type { GameState } from '../types/game';
import type { EndingVariant } from '../types/game';
import { endingVariants } from '../content/endings';

export const computeEnding = (state: GameState): EndingVariant => {
  const scheduleMetric = state.studioMetrics.find((metric) => metric.id === 'schedule');
  const moraleMetric = state.studioMetrics.find((metric) => metric.id === 'morale');

  const scheduleValue = scheduleMetric?.value ?? 50;
  const moraleValue = moraleMetric?.value ?? 50;

  const averageBurnout =
    state.team.reduce((sum, member) => sum + member.burnoutLevel, 0) / state.team.length;

  if (scheduleValue >= 55 && averageBurnout < 70) {
    return endingVariants[0]!; // Exceeds Expectations — shipped on time, team somewhat intact
  }

  if (scheduleValue < 55 && moraleValue >= 40) {
    return endingVariants[1]!; // Meets Expectations — shipped late but team survived
  }

  return endingVariants[2]!; // Development Needed — rough ship
};

export const computeTeamMemberOutcomeType = (burnoutLevel: number): 'good' | 'bad' =>
  burnoutLevel < 60 ? 'good' : 'bad';
