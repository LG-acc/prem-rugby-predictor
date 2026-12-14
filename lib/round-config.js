import { badgeFor } from './team-badges.js';

const fixtures = [
  { game: 1, home: 'Newcastle Red Bulls', away: 'Bath Rugby', kickoffIso: '2026-12-18T19:45:00Z', kickoff: 'Friday, 18 December 2026 – 19:45' },
  { game: 2, home: 'Gloucester Rugby', away: 'Saracens', kickoffIso: '2026-12-19T15:00:00Z', kickoff: 'Saturday, 19 December 2026 – 15:00' },
  { game: 3, home: 'Leicester Tigers', away: 'Sale Sharks', kickoffIso: '2026-12-19T15:05:00Z', kickoff: 'Saturday, 19 December 2026 – 15:05' },
  { game: 4, home: 'Northampton Saints', away: 'Exeter Chiefs', kickoffIso: '2026-12-19T17:30:00Z', kickoff: 'Saturday, 19 December 2026 – 17:30' },
  { game: 5, home: 'Bristol Bears', away: 'Harlequins', kickoffIso: '2026-12-20T15:00:00Z', kickoff: 'Sunday, 20 December 2026 – 15:00' }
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
  round: 7,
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
