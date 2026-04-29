export type Metric = {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly invertBadGood?: boolean;
};

export type TeamMember = {
  readonly id: string;
  readonly displayName: string;
  readonly role: string;
  readonly avatarSeed: string;
  readonly personalContext: string;
  readonly burnoutLevel: number;
  readonly isStillEmployed: boolean;
  readonly privateOutcomeLog: ReadonlyArray<string>;
};

export type TeamEffect = {
  readonly teamMemberId: string;
  readonly burnoutDelta: number;
  readonly logEntry: string;
};

export type DecisionOption = {
  readonly id: string;
  readonly label: string;
  readonly subLabel?: string;
  readonly studioEffects: Partial<Record<'schedule' | 'morale' | 'quality' | 'budget', number>>;
  readonly teamEffects: ReadonlyArray<TeamEffect>;
  readonly hiddenQuoteId?: string;
};

export type Decision = {
  readonly id: string;
  readonly weekNumber: number;
  readonly headline: string;
  readonly framing: ReadonlyArray<string>;
  readonly options: readonly [DecisionOption, DecisionOption];
};

export type DecisionRecord = {
  readonly decisionId: string;
  readonly chosenOptionId: string;
};

export type GamePhase = 'intro' | 'playing' | 'ending';

export type GameState = {
  readonly currentDecisionIndex: number;
  readonly studioMetrics: ReadonlyArray<Metric>;
  readonly team: ReadonlyArray<TeamMember>;
  readonly decisionHistory: ReadonlyArray<DecisionRecord>;
  readonly phase: GamePhase;
};

export type Quote = {
  readonly id: string;
  readonly quoteText: string;
  readonly attribution: string;
  readonly sourceCitationId: string;
};

export type Citation = {
  readonly id: string;
  readonly reference: string;
};

export type EndingVariant = {
  readonly id: string;
  readonly performanceRating: string;
  readonly headlineMessage: string;
  readonly leadershipQuote: string;
  readonly metricsCommentary: string;
};

export type GameAction =
  | { readonly type: 'START_GAME' }
  | { readonly type: 'MAKE_DECISION'; readonly optionId: string; readonly decisionId: string }
  | { readonly type: 'ADVANCE_TO_ENDING' }
  | { readonly type: 'RESET' };
