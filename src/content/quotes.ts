import type { Quote } from '../types/game';

export const quotes: ReadonlyArray<Quote> = [
  {
    id: 'quote-passion-trap',
    quoteText: 'They use your passion as a leash.',
    attribution: 'Anonymous developer, quoted in Cote & Harris (2021)',
    sourceCitationId: 'cote-harris-2021',
  },
  {
    id: 'quote-invisible-cost',
    quoteText: 'The cost is always absorbed by someone invisible.',
    attribution: 'Anonymous developer, quoted in Bulut (2020)',
    sourceCitationId: 'bulut-2020',
  },
  {
    id: 'quote-voluntary-mandatory',
    quoteText: '"Voluntary" overtime is mandatory if you want to keep your job.',
    attribution: 'IGDA Developer Satisfaction Survey respondent (2021)',
    sourceCitationId: 'igda-2021',
  },
  {
    id: 'quote-crunch-culture',
    quoteText: 'Crunch is not a failure of planning. It is the plan.',
    attribution: 'Anonymous developer, quoted in Schreier (2020)',
    sourceCitationId: 'schreier-2020',
    // TODO: verify exact wording — paraphrased from Blood, Sweat, and Pixels reporting
  },
  {
    id: 'quote-scope-vs-people',
    quoteText: 'They will cut anything before they cut the date. Except people.',
    attribution: 'Anonymous producer, quoted in Cote & Harris (2021)',
    sourceCitationId: 'cote-harris-2021',
  },
  {
    id: 'quote-contractor-disposable',
    quoteText: 'Contract QA are treated as disposable. Hired to crunch, discarded after.',
    attribution: 'Anonymous QA tester, quoted in Bulut (2020)',
    sourceCitationId: 'bulut-2020',
  },
  {
    id: 'quote-wellness-theatre',
    quoteText: 'They offered yoga while we worked eighty-hour weeks.',
    attribution: 'Anonymous developer, reported in Kotaku (2018)',
    sourceCitationId: 'schreier-2018-kotaku',
    // TODO: verify source — attributed to Rockstar crunch reporting
  },
  {
    id: 'quote-performative-care',
    quoteText: 'Wellness programs are how companies perform care without practising it.',
    attribution: 'Paraphrased from Cote & Harris (2021)',
    sourceCitationId: 'cote-harris-2021',
  },
  {
    id: 'quote-visa-leverage',
    quoteText: 'My visa was tied to the studio. I could not afford to complain.',
    attribution: 'Anonymous developer, quoted in Bulut (2020)',
    sourceCitationId: 'bulut-2020',
  },
  {
    id: 'quote-deferred-promises',
    quoteText: '"After launch" is where promises go to die.',
    attribution: 'Anonymous developer, quoted in Cote & Harris (2021)',
    sourceCitationId: 'cote-harris-2021',
  },
  {
    id: 'quote-silence-workers',
    quoteText: 'We were told passion means not talking about the hard parts publicly.',
    attribution: 'Anonymous developer, reported in Jacobin (2019)',
    sourceCitationId: 'woodcock-2019',
  },
  {
    id: 'quote-chilling-effect',
    quoteText: 'One person gets talked to, and everyone else goes silent.',
    attribution: 'Anonymous developer, quoted in Cote & Harris (2021)',
    sourceCitationId: 'cote-harris-2021',
  },
  {
    id: 'quote-one-last-sprint',
    quoteText: 'Every crunch is the "last one." There is always another.',
    attribution: 'IGDA Developer Satisfaction Survey respondent (2021)',
    sourceCitationId: 'igda-2021',
  },
  {
    id: 'quote-no-good-choice',
    quoteText: 'The system is designed so every choice a manager makes is harmful to someone.',
    attribution: 'Paraphrased from Cote & Harris (2021), drawing on Berlant (2011)',
    sourceCitationId: 'cote-harris-2021',
  },
];
