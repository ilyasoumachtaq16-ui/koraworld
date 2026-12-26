export type Match = {
  id: number; competition: string; country: string; home: string; away: string;
  homeCode: string; awayCode: string; homeScore?: number; awayScore?: number;
  time: string; status: 'LIVE' | 'UPCOMING' | 'FT'; minute?: string;
};

// Demo fixtures for the first UI milestone. Replace with licensed Football API data in phase 2.
export const matches: Match[] = [
  { id: 1, competition: 'Premier League', country: 'England', home: 'Arsenal', away: 'Chelsea', homeCode: 'ARS', awayCode: 'CHE', homeScore: 2, awayScore: 1, time: '67\'', status: 'LIVE', minute: '67\'' },
  { id: 2, competition: 'La Liga', country: 'Spain', home: 'Real Madrid', away: 'Sevilla', homeCode: 'RMA', awayCode: 'SEV', time: '20:00', status: 'UPCOMING' },
  { id: 3, competition: 'Serie A', country: 'Italy', home: 'Inter', away: 'Napoli', homeCode: 'INT', awayCode: 'NAP', homeScore: 1, awayScore: 1, time: 'HT', status: 'LIVE', minute: 'HT' },
  { id: 4, competition: 'Ligue 1', country: 'France', home: 'PSG', away: 'Lyon', homeCode: 'PSG', awayCode: 'LYO', time: '21:00', status: 'UPCOMING' },
  { id: 5, competition: 'Bundesliga', country: 'Germany', home: 'Bayern Munich', away: 'Dortmund', homeCode: 'BAY', awayCode: 'BVB', homeScore: 3, awayScore: 0, time: 'FT', status: 'FT' },
];

export const leagues = [
  { name: 'Premier League', country: 'England', mark: '🏴' },
  { name: 'La Liga', country: 'Spain', mark: '🇪🇸' },
  { name: 'Champions League', country: 'Europe', mark: '⭐' },
  { name: 'Serie A', country: 'Italy', mark: '🇮🇹' },
  { name: 'Bundesliga', country: 'Germany', mark: '🇩🇪' },
  { name: 'Ligue 1', country: 'France', mark: '🇫🇷' },
];

export const table = [
  { pos: 1, club: 'Liverpool', played: 18, gd: '+28', pts: 42 },
  { pos: 2, club: 'Arsenal', played: 18, gd: '+22', pts: 40 },
  { pos: 3, club: 'Manchester City', played: 17, gd: '+21', pts: 39 },
  { pos: 4, club: 'Aston Villa', played: 18, gd: '+16', pts: 38 },
  { pos: 5, club: 'Tottenham', played: 18, gd: '+12', pts: 36 },
];
