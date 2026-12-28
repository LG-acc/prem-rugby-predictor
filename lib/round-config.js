import { badgeFor } from './team-badges.js';

const fixtures = [
  { game: 1, home: 'Gloucester Rugby', away: 'Bristol Bears', kickoffIso: '2027-01-01T19:45:00Z', kickoff: 'Friday, 1 January 2027 – 19:45' },
  { game: 2, home: 'Saracens', away: 'Bath Rugby', kickoffIso: '2027-01-02T15:05:00Z', kickoff: 'Saturday, 2 January 2027 – 15:05' },
  { game: 3, home: 'Leicester Tigers', away: 'Exeter Chiefs', kickoffIso: '2027-01-02T17:30:00Z', kickoff: 'Saturday, 2 January 2027 – 17:30' },
  { game: 4, home: 'Newcastle Red Bulls', away: 'Harlequins', kickoffIso: '2027-01-02T17:30:00Z', kickoff: 'Saturday, 2 January 2027 – 17:30' },
  { game: 5, home: 'Northampton Saints', away: 'Sale Sharks', kickoffIso: '2027-01-03T15:00:00Z', kickoff: 'Sunday, 3 January 2027 – 15:00' }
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
  round: 9,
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
