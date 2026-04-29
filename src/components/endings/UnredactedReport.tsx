import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import type { GameState, DecisionRecord } from '../../types/game';
import { quotes } from '../../content/quotes';
import { decisions } from '../../content/decisions';
import { postLaunchOutcomes } from '../../content/endings';
import { computeTeamMemberOutcomeType } from '../../utils/computeEnding';

type UnredactedReportProps = {
  readonly gameState: GameState;
  readonly onContinue: () => void;
};

const getQuotesForDecisionHistory = (
  decisionHistory: ReadonlyArray<DecisionRecord>,
): ReadonlyArray<{ quoteText: string; attribution: string }> => {
  const quoteEntries: Array<{ quoteText: string; attribution: string }> = [];

  for (const record of decisionHistory) {
    const decision = decisions.find((decisionItem) => decisionItem.id === record.decisionId);
    const chosenOption = decision?.options.find((option) => option.id === record.chosenOptionId);
    if (chosenOption?.hiddenQuoteId) {
      const quote = quotes.find((quoteItem) => quoteItem.id === chosenOption.hiddenQuoteId);
      if (quote) {
        quoteEntries.push({ quoteText: quote.quoteText, attribution: quote.attribution });
      }
    }
  }

  return quoteEntries;
};

const UnredactedReport = ({ gameState, onContinue }: UnredactedReportProps) => {
  const relevantQuotes = React.useMemo(
    () => getQuotesForDecisionHistory(gameState.decisionHistory),
    [gameState.decisionHistory],
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 960, mx: 'auto', width: '100%' }}>
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="h1"
          sx={{ fontWeight: 700, mb: 1.5, color: 'error.main' }}
        >
          Unredacted Report
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.15rem' }}>
          This is what the performance review did not show you. These are the people behind the metrics.
        </Typography>
      </Box>

      {gameState.team.map((member) => {
        const outcomeType = computeTeamMemberOutcomeType(member.burnoutLevel);
        const memberOutcomes = postLaunchOutcomes[member.id];
        const postLaunchText = memberOutcomes
          ? memberOutcomes[outcomeType]
          : 'Outcome unknown.';

        return (
          <Card key={member.id} sx={{ bgcolor: 'background.paper' }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1.5 }}>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {member.displayName}
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                  {member.role} — Burnout: {member.burnoutLevel}%
                </Typography>
              </Box>

              <Typography variant="body1" sx={{ color: 'warning.main', mb: 2, fontStyle: 'italic' }}>
                {member.personalContext}
              </Typography>

              {member.privateOutcomeLog.length > 0 && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
                    Private journal entries:
                  </Typography>
                  {member.privateOutcomeLog.map((entry, entryIndex) => (
                    <Typography
                      key={entryIndex}
                      variant="body1"
                      sx={{
                        pl: 2.5,
                        borderLeft: '3px solid',
                        borderColor: 'error.main',
                        mb: 1.5,
                        lineHeight: 1.8,
                      }}
                    >
                      &ldquo;{entry}&rdquo;
                    </Typography>
                  ))}
                </Box>
              )}

              <Divider sx={{ my: 1.5 }} />

              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', mb: 0.5 }}>
                Post-launch outcome:
              </Typography>
              <Typography variant="body1" sx={{ color: outcomeType === 'bad' ? 'error.main' : 'success.main', fontSize: '1.1rem' }}>
                {postLaunchText}
              </Typography>
            </CardContent>
          </Card>
        );
      })}

      {relevantQuotes.length > 0 && (
        <Card sx={{ bgcolor: 'background.paper' }}>
          <CardContent>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
              What real developers said
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
              Each quote below corresponds to a decision you made. These are from real anonymised developer testimony.
            </Typography>
            {relevantQuotes.map((quote, quoteIndex) => (
              <Box key={quoteIndex} sx={{ mb: 3 }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontStyle: 'italic',
                    fontSize: '1.15rem',
                    pl: 2.5,
                    borderLeft: '3px solid',
                    borderColor: 'warning.main',
                    mb: 0.5,
                  }}
                >
                  &ldquo;{quote.quoteText}&rdquo;
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', pl: 2.5 }}>
                  — {quote.attribution}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      )}

      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Button variant="outlined" color="error" size="large" onClick={onContinue}>
          Continue
        </Button>
      </Box>
    </Box>
  );
};

export default UnredactedReport;
