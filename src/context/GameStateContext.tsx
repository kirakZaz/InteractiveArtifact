import React from 'react';
import type { GameState, GameAction, DecisionOption } from '../types/game';
import { initialTeam } from '../content/team';
import { decisions } from '../content/decisions';
import { applyDecisionEffects } from '../utils/applyDecisionEffects';

const initialMetrics: GameState['studioMetrics'] = [
  { id: 'schedule', label: 'Schedule', value: 50 },
  { id: 'morale', label: 'Team Morale', value: 60 },
  { id: 'quality', label: 'Build Quality', value: 45 },
  { id: 'budget', label: 'Budget', value: 65 },
];

const initialState: GameState = {
  currentDecisionIndex: 0,
  studioMetrics: initialMetrics,
  team: initialTeam,
  decisionHistory: [],
  phase: 'intro',
};

const findChosenOption = (decisionId: string, optionId: string): DecisionOption | undefined => {
  const decision = decisions.find((decisionItem) => decisionItem.id === decisionId);
  return decision?.options.find((option) => option.id === optionId);
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'START_GAME':
      return { ...initialState, phase: 'playing' };

    case 'MAKE_DECISION': {
      const chosenOption = findChosenOption(action.decisionId, action.optionId);
      if (!chosenOption) return state;

      const stateAfterEffects = applyDecisionEffects(state, chosenOption);
      const nextIndex = state.currentDecisionIndex + 1;
      const isLastDecision = nextIndex >= decisions.length;

      return {
        ...stateAfterEffects,
        currentDecisionIndex: nextIndex,
        decisionHistory: [
          ...state.decisionHistory,
          { decisionId: action.decisionId, chosenOptionId: action.optionId },
        ],
        phase: isLastDecision ? 'ending' : 'playing',
      };
    }

    case 'ADVANCE_TO_ENDING':
      return { ...state, phase: 'ending' };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
};

type GameStateContextValue = {
  readonly state: GameState;
  readonly dispatch: React.Dispatch<GameAction>;
};

const GameStateContext = React.createContext<GameStateContextValue | null>(null);

type GameStateProviderProps = {
  readonly children: React.ReactNode;
};

export const GameStateProvider = ({ children }: GameStateProviderProps) => {
  const [state, dispatch] = React.useReducer(gameReducer, initialState);

  const contextValue = React.useMemo(
    () => ({ state, dispatch }),
    [state, dispatch],
  );

  return (
    <GameStateContext.Provider value={contextValue}>
      {children}
    </GameStateContext.Provider>
  );
};

export const useGameStateContext = (): GameStateContextValue => {
  const context = React.useContext(GameStateContext);
  if (!context) {
    throw new Error('useGameStateContext must be used within a GameStateProvider');
  }
  return context;
};
