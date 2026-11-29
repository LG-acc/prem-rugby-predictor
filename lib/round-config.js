import { badgeFor } from './team-badges.js';

const fixtures = [
  { game: 1, home: 'Bath Rugby', away: 'Bristol Bears', kickoffIso: '2026-12-04T19:45:00Z', kickoff: 'Friday, 4 December 2026 – 19:45' },
  { game: 2, home: 'Gloucester Rugby', away: 'Newcastle Red Bulls', kickoffIso: '2026-12-05T15:00:00Z', kickoff: 'Saturday, 5 December 2026 – 15:00' },
  { game: 3, home: 'Harlequins', away: 'Leicester Tigers', kickoffIso: '2026-12-05T15:05:00Z', kickoff: 'Saturday, 5 December 2026 – 15:05' },
  { game: 4, home: 'Saracens', away: 'Northampton Saints', kickoffIso: '2026-12-05T17:30:00Z', kickoff: 'Saturday, 5 December 2026 – 17:30' },
  { game: 5, home: 'Sale Sharks', away: 'Exeter Chiefs', kickoffIso: '2026-12-06T15:00:00Z', kickoff: 'Sunday, 6 December 2026 – 15:00' }
].map(fixture => ({
  ...fixture,
  homeBadge: badgeFor(fixture.home),
  awayBadge: badgeFor(fixture.away)
}));

const firstFixture = fixtures.reduce((earliest, fixture) =>
  new Date(fixture.kickoffIso) < new Date(earliest.kickoffIso) ? fixture : earliest
);

export const roundConfig = {
  season: '2026/27',
  round: 6,
  firstKickoff: firstFixture.kickoffIso,
  firstKickoffDisplay: firstFixture.kickoff,
  submissionsClosed: false,
  predictionsVisible: false,
  players: ['Luke', 'Jo', 'Steve', 'Deb', 'Cas', 'Ash'],
  fixtures
};

export function submissionPrefix() {
  return `submissions/${roundConfig.season.replace('/', '-')}/round-${roundConfig.round}/`;
}
