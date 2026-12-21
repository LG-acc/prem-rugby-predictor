import { badgeFor } from './team-badges.js';

const fixtures = [
  { game: 1, home: 'Bristol Bears', away: 'Newcastle Red Bulls', kickoffIso: '2026-12-26T15:05:00Z', kickoff: 'Saturday, 26 December 2026 – 15:05' },
  { game: 2, home: 'Sale Sharks', away: 'Gloucester Rugby', kickoffIso: '2026-12-26T17:30:00Z', kickoff: 'Saturday, 26 December 2026 – 17:30' },
  { game: 3, home: 'Exeter Chiefs', away: 'Saracens', kickoffIso: '2026-12-27T15:05:00Z', kickoff: 'Sunday, 27 December 2026 – 15:05' },
  { game: 4, home: 'Bath Rugby', away: 'Leicester Tigers', kickoffIso: '2026-12-27T17:30:00Z', kickoff: 'Sunday, 27 December 2026 – 17:30' },
  { game: 5, home: 'Harlequins', away: 'Northampton Saints', kickoffIso: '2026-12-28T17:00:00Z', kickoff: 'Monday, 28 December 2026 – 17:00' }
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
  round: 8,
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
