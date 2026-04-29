import type { Decision } from '../types/game';

export const decisions: ReadonlyArray<Decision> = [
  {
    id: 'week1-paternity',
    weekNumber: 1,
    headline: 'Quick sync: Marcus asked about his leave request',
    framing:
      ['Marcus has pre-approved paternity leave starting Monday — two weeks. **Leadership "strongly suggested" you have a chat with him** before he goes.',  'The critical rendering pipeline refactor is on his plate.','No one else has full context on it. You have six weeks to ship.'],
    options: [
      {
        id: 'week1-split-leave',
        label: 'Align on flexibility',
        subLabel: 'Ask if he can split the leave — one week now, one after launch',
        studioEffects: { schedule: 10, morale: -5 },
        teamEffects: [
          {
            teamMemberId: 'marcus',
            burnoutDelta: 15,
            logEntry: 'She said I could "split it". I don\'t think I can say no. My wife cried when I told her.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: 5,
            logEntry: 'Marcus is back after one week. He looks exhausted. I thought he had two weeks off?',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: 5,
            logEntry: 'Marcus came back early from paternity leave. That\'s dedication. I hope I\'m that committed someday.',
          },
        ],
        hiddenQuoteId: 'quote-passion-trap',
      },
      {
        id: 'week1-protect-leave',
        label: 'Protect the leave',
        subLabel: 'Reassign his critical path work to Priya and let him go',
        studioEffects: { schedule: -10, quality: -5 },
        teamEffects: [
          {
            teamMemberId: 'marcus',
            burnoutDelta: -5,
            logEntry: 'She protected my leave. I\'m grateful. But I can see the Slack messages piling up — they need me and I\'m not there.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: 15,
            logEntry: 'I now own the rendering pipeline on top of my own work. No one asked if I had capacity. They just assigned it.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: 5,
            logEntry: 'The rendering handover was messy. QA is going to eat the cost of that.',
          },
        ],
        hiddenQuoteId: 'quote-invisible-cost',
      },
    ],
  },
  {
    id: 'week2-weekend-sprint',
    weekNumber: 2,
    headline: 'Voluntary Weekend Sprint',
    framing: [
      'You\'re behind by about three days. Not catastrophic, but leadership noticed.',
      'Someone suggested a weekend work session — "totally voluntary." You\'re drafting the Slack message.',
      '**The team will read between the lines** of whatever you write.',
    ],
    options: [
      {
        id: 'week2-pizza-saturday',
        label: 'Send the fun invite',
        subLabel: '"Who\'s in for pizza and a build sprint Saturday? No pressure!"',
        studioEffects: { schedule: 8, morale: -10 },
        teamEffects: [
          {
            teamMemberId: 'jordan',
            burnoutDelta: 15,
            logEntry: '"No pressure." I have therapy Saturday morning. If I don\'t show up, I\'m "not a team player." If I do, I miss the one thing keeping me functional.',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: 10,
            logEntry: 'Of course I\'m going in Saturday! Free pizza and I get to hang out with the team. This is what game dev is about.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: 10,
            logEntry: 'I\'ve seen this message fifteen times at this studio. "Voluntary." Sure. My daughter\'s soccer game is Saturday.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: 10,
            logEntry: 'I can\'t say no. My visa is tied to this job. "Voluntary" is a word for people who have choices.',
          },
        ],
        hiddenQuoteId: 'quote-voluntary-mandatory',
      },
      {
        id: 'week2-no-sprint',
        label: 'Go on record',
        subLabel: 'Tell the team the weekend sprint is genuinely not required',
        studioEffects: { schedule: -5, morale: 10 },
        teamEffects: [
          {
            teamMemberId: 'jordan',
            burnoutDelta: -5,
            logEntry: 'She said we don\'t have to come in. I actually believe her. First time in months I\'m not dreading the weekend.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: -5,
            logEntry: 'She said no weekend work. Leadership won\'t like that. I wonder how long she\'ll last in this role.',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: 0,
            logEntry: 'No Saturday sprint. Honestly... I was kind of looking forward to it. Is that weird?',
          },
        ],
        hiddenQuoteId: 'quote-crunch-culture',
      },
    ],
  },
  {
    id: 'week3-qa-escalation',
    weekNumber: 3,
    headline: 'QA escalation: 200+ bugs flagged',
    framing: [
      'Elena\'s QA team flagged 214 bugs in the latest milestone build, 38 of them critical. **The build is not shippable.**',
      'You have two realistic options: cut scope and lose a feature marketing already announced, or scale the team fast with short-term contract QA.',
    ],
    options: [
      {
        id: 'week3-cut-scope',
        label: 'Re-triage and cut scope',
        subLabel: 'Drop the online co-op mode. Focus on a polished single-player launch.',
        studioEffects: { quality: 15, schedule: 10, budget: 5, morale: 5 },
        teamEffects: [
          {
            teamMemberId: 'elena',
            burnoutDelta: -10,
            logEntry: 'She actually listened. We cut co-op. The bug count is manageable now. I forgot what manageable felt like.',
          },
          {
            teamMemberId: 'jordan',
            burnoutDelta: -5,
            logEntry: 'Cutting co-op means half my UI work this quarter goes in the bin. But honestly? Relief.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: -5,
            logEntry: 'Co-op is cut. Three months of my netcode work, gone. But the remaining codebase is cleaner. I can breathe.',
          },
        ],
        hiddenQuoteId: 'quote-scope-vs-people',
      },
      {
        id: 'week3-hire-contractors',
        label: 'Scale the team',
        subLabel: 'Bring in 8 contract QA testers on 6-week agreements. No benefits.',
        studioEffects: { schedule: 5, budget: -15, quality: 5 },
        teamEffects: [
          {
            teamMemberId: 'elena',
            burnoutDelta: 15,
            logEntry: 'Eight new testers I have to onboard in two days. They have no context. No benefits. They\'ll be gone before they learn the codebase.',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: 5,
            logEntry: 'New QA people showed up. They seem stressed already. One of them asked me if the crunch is always like this. I didn\'t know what to say.',
          },
        ],
        hiddenQuoteId: 'quote-contractor-disposable',
      },
    ],
  },
  {
    id: 'week3-wellness',
    weekNumber: 3,
    headline: 'HR wants to roll out a wellness initiative',
    framing: [
      'HR is offering an optional mindfulness webinar series — "Breathe & Build: Finding Balance in Creative Work."',
      'They want your sign-off on how to position it to the team. **You know leadership will look at participation numbers.**',
    ],
    options: [
      {
        id: 'week3-optional-wellness',
        label: 'Keep it genuinely optional',
        subLabel: 'Share the link, no tracking, no follow-up',
        studioEffects: { morale: 3 },
        teamEffects: [
          {
            teamMemberId: 'jordan',
            burnoutDelta: -3,
            logEntry: 'A mindfulness webinar. At least they\'re not forcing it. I might actually go if it\'s really optional.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: 0,
            logEntry: 'Mindfulness webinar. Sure. How about hiring enough people instead?',
          },
        ],
        hiddenQuoteId: 'quote-wellness-theatre',
      },
      {
        id: 'week3-mandate-wellness',
        label: 'Mandate and track attendance',
        subLabel: 'Record participation as a "care metric" for leadership',
        studioEffects: { morale: -8 },
        teamEffects: [
          {
            teamMemberId: 'jordan',
            burnoutDelta: 10,
            logEntry: 'Mandatory mindfulness. Tracked attendance. The thing that is burning me out is now also monitoring how I cope with being burned out.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: 5,
            logEntry: 'I have to attend a webinar about breathing exercises while working 55-hour weeks. This is a joke.',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: 3,
            logEntry: 'The wellness webinar was actually nice? But people seemed annoyed it was mandatory. I don\'t really get why.',
          },
        ],
        hiddenQuoteId: 'quote-performative-care',
      },
    ],
  },
  {
    id: 'week4-priya-raise',
    weekNumber: 4,
    headline: 'Priya has asked for a raise',
    framing: [
      'Priya has been carrying the team. She\'s taken on Marcus\'s pipeline work, shipped two critical features ahead of schedule, and fixed a blocker that would have cost a week.',
      'She\'s asked to meet about her compensation. You know the budget is tight.',
      'You also know **she can\'t easily leave — her visa is tied to Lumen.**',
    ],
    options: [
      {
        id: 'week4-spot-bonus',
        label: 'Offer a spot bonus',
        subLabel: 'A one-time $2,000 recognition payment. No change to base salary.',
        studioEffects: { budget: -3, morale: -5 },
        teamEffects: [
          {
            teamMemberId: 'priya',
            burnoutDelta: 15,
            logEntry: 'A spot bonus. Two thousand dollars for three months of doing two people\'s jobs. She knows I can\'t leave. She knows.',
          },
        ],
        hiddenQuoteId: 'quote-visa-leverage',
      },
      {
        id: 'week4-promise-review',
        label: 'Promise a review after ship',
        subLabel: '"Let\'s revisit comp once we\'re through launch — I\'ll advocate for you."',
        studioEffects: { morale: -3 },
        teamEffects: [
          {
            teamMemberId: 'priya',
            burnoutDelta: 10,
            logEntry: '"After ship." They always say after. After the milestone. After the launch. After the patch. There is no after.',
          },
        ],
        hiddenQuoteId: 'quote-deferred-promises',
      },
    ],
  },
  {
    id: 'week5-social-media',
    weekNumber: 5,
    headline: 'A team member tweeted about fatigue',
    framing: [
      'Tyler posted: "Month 2 of crunch. Living at the office. But we\'re making something special. #gamedev #blessed." It got 2,000 likes.',
      'PR flagged it — not because of the crunch admission, but because he mentioned the unannounced feature in a follow-up reply.',
      'PR wants "a response." **Tyler has no idea he\'s in trouble.**',
    ],
    options: [
      {
        id: 'week5-social-policy',
        label: 'Send a policy reminder',
        subLabel: 'Draft an internal-only reminder about the social media policy. Don\'t name Tyler.',
        studioEffects: { morale: -5 },
        teamEffects: [
          {
            teamMemberId: 'tyler',
            burnoutDelta: 10,
            logEntry: 'A company-wide email about social media policy went out an hour after my tweet. Everyone knows it\'s about me. I was just excited about the game.',
          },
          {
            teamMemberId: 'jordan',
            burnoutDelta: 5,
            logEntry: 'Tyler\'s tweet was flagged. Not the part about crunch. The part about the feature. Priorities.',
          },
        ],
        hiddenQuoteId: 'quote-silence-workers',
      },
      {
        id: 'week5-manager-checkin',
        label: 'Have his manager check in',
        subLabel: 'Ask Tyler\'s lead to have a "friendly chat" about online presence',
        studioEffects: { morale: -3 },
        teamEffects: [
          {
            teamMemberId: 'tyler',
            burnoutDelta: 15,
            logEntry: 'My lead pulled me aside for a "chat." Said I should be careful what I post. I asked if I was in trouble. He said no. But his face said yes. I deleted everything.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: 5,
            logEntry: 'Tyler came back from his "chat" looking like a ghost. He\'s twenty-three. He deleted all his tweets. They broke the kid.',
          },
        ],
        hiddenQuoteId: 'quote-chilling-effect',
      },
    ],
  },
  {
    id: 'week6-ship-week',
    weekNumber: 6,
    headline: 'Ship week. The final call.',
    framing: [
      'It\'s the last week. The build is close but not gold. Marketing has a $4M campaign locked to Friday\'s date.',
      'Leadership says ship. **The team is running on caffeine and resignation.**',
      'You can greenlight the final push — 70-hour week, catered dinners, shuttles home after midnight — or you can delay by two weeks and face the fallout.',
    ],
    options: [
      {
        id: 'week6-final-push',
        label: 'Greenlight the final push',
        subLabel: 'Catered dinners. Shuttle service. "One last sprint, team. We\'re so close."',
        studioEffects: { schedule: 15, morale: -15, quality: -5 },
        teamEffects: [
          {
            teamMemberId: 'marcus',
            burnoutDelta: 20,
            logEntry: 'Seven days. Seventy hours. My kids don\'t recognise my voice on the phone anymore. But we shipped.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: 20,
            logEntry: 'The shuttle dropped me home at 2 AM. I sat in the car park for twenty minutes because I forgot which floor I live on.',
          },
          {
            teamMemberId: 'jordan',
            burnoutDelta: 25,
            logEntry: 'I haven\'t seen my therapist in three weeks. I can\'t feel anything. The game shipped. I don\'t care.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: 20,
            logEntry: 'My daughter asked why I wasn\'t at her recital. I said I was making a game. She said she hates games.',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: 15,
            logEntry: 'We did it! We actually shipped! I\'m so tired I can\'t see straight but... we did it. Right? This is what it feels like?',
          },
        ],
        hiddenQuoteId: 'quote-one-last-sprint',
      },
      {
        id: 'week6-delay-launch',
        label: 'Delay launch by two weeks',
        subLabel: 'Leadership will be furious. Marketing loses its window. But the team survives.',
        studioEffects: { schedule: -20, morale: 10, quality: 10, budget: -10 },
        teamEffects: [
          {
            teamMemberId: 'marcus',
            burnoutDelta: -5,
            logEntry: 'She delayed. Leadership is furious. I heard her getting yelled at through the wall. But I went home at six today.',
          },
          {
            teamMemberId: 'priya',
            burnoutDelta: -5,
            logEntry: 'Two more weeks, but at a human pace. I don\'t know if she\'ll still have her job after this. I hope she does.',
          },
          {
            teamMemberId: 'jordan',
            burnoutDelta: -10,
            logEntry: 'She chose the team over the date. I made my therapy appointment. I cried for the first time in weeks.',
          },
          {
            teamMemberId: 'elena',
            burnoutDelta: -5,
            logEntry: 'She delayed. Seven years here and I\'ve never seen a producer do that. She\'s going to get fired.',
          },
          {
            teamMemberId: 'tyler',
            burnoutDelta: -3,
            logEntry: 'We\'re not shipping Friday. People seem... relieved? I thought we\'d be upset. I don\'t understand this industry yet.',
          },
        ],
        hiddenQuoteId: 'quote-no-good-choice',
      },
    ],
  },
];
