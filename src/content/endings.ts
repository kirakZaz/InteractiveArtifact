import type { EndingVariant } from '../types/game';

export const endingVariants: ReadonlyArray<EndingVariant> = [
  {
    id: 'ending-shipped-on-time',
    performanceRating: 'Exceeds Expectations',
    headlineMessage: 'You shipped on time.',
    leadershipQuote:
      '"Incredible work from the whole team. This is what Lumen is about — passion, commitment, and delivering world-class experiences. Proud of every single one of you." — David Holt, CEO',
    metricsCommentary:
      'Project Meridian launched on schedule. Metacritic aggregate pending. Marketing spend fully utilised. Team retention metrics will be reviewed in Q3.',
  },
  {
    id: 'ending-shipped-late',
    performanceRating: 'Meets Expectations',
    headlineMessage: 'You shipped. Two weeks late.',
    leadershipQuote:
      '"The team showed resilience in a challenging cycle. While the delay was unfortunate, the final product reflects our commitment to quality. Lessons learned for next time." — David Holt, CEO',
    metricsCommentary:
      'Project Meridian launched two weeks behind schedule. Marketing window partially missed. Quality metrics improved. Leadership has noted the delay for your performance review.',
  },
  {
    id: 'ending-rough-ship',
    performanceRating: 'Development Needed',
    headlineMessage: 'You shipped. At what cost?',
    leadershipQuote:
      '"We got it out the door, but the process concerns me. We need to talk about sustainability and your leadership approach going forward." — David Holt, CEO',
    metricsCommentary:
      'Project Meridian launched with significant quality concerns. Three team members flagged in HR systems. Post-mortem scheduled. Your probation review has been moved up.',
  },
];

export const weekTransitionQuotes: ReadonlyArray<string> = [
  'Great teams ship great games.',
  'Passion is our greatest asset.',
  'We build worlds. That takes commitment.',
  'The best work comes from people who care.',
  'Almost there. The finish line is in sight.',
  'One team. One dream. One ship date.',
];

export const finalStatementText =
  'There is no ending where everyone is okay. That is the argument.';

export const finalStatementSubtext =
  'The game industry uses passion-driven discourse — "dream job," "good crunch," "we\'re a family" — to normalise exploitative labour practices. Lauren Berlant calls this cruel optimism: an attachment to something that is actively harmful to the person attached to it. You were asked to be the instrument of that attachment. Every choice you were given was constrained by a system designed to extract maximum labour at minimum cost. The discomfort you feel is the point.';

export const postLaunchOutcomes: Record<string, { good: string; bad: string }> = {
  marcus: {
    good: 'Marcus took his full leave after launch. He requested a transfer to a smaller team with predictable hours. His request was approved three months later.',
    bad: 'Marcus took unpaid stress leave three weeks after launch. His partner filed for separation during that period. He returned to work after six weeks but moved to a non-leadership role.',
  },
  priya: {
    good: 'Priya received a market-rate adjustment in Q3. She stayed at Lumen for another year before moving to a senior architect role at a studio with better visa support.',
    bad: 'Priya left the game industry entirely. She took a backend role at a fintech company. "I still love games," she told a friend. "I just can\'t make them anymore."',
  },
  jordan: {
    good: 'Jordan maintained their therapy schedule. They took a week of PTO after launch and came back with renewed energy for the DLC cycle.',
    bad: 'Jordan was hospitalised for a mental health crisis two months after launch. They did not return to Lumen. Their LinkedIn now says "Taking time to heal."',
  },
  elena: {
    good: 'Elena was finally promoted to Associate Producer in the next cycle. She implemented a sustainable QA process that became a studio template.',
    bad: 'Elena quit six months after launch. After seven years. She said: "I kept waiting for it to get better. It doesn\'t get better. You just get used to it, and then you realise getting used to it was the worst part."',
  },
  tyler: {
    good: 'Tyler remained enthusiastic. He joined a mentorship program and started asking harder questions about work-life boundaries. He might be okay.',
    bad: 'Tyler burned out within eighteen months. He left the industry before his twenty-fifth birthday. His last tweet: "I thought it was supposed to be fun."',
  },
};
