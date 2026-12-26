import { NextResponse } from 'next/server';

export const revalidate = 300;

type ApiFixture = {
  fixture?: { id?: number; date?: string; status?: { short?: string; elapsed?: number | null } };
  league?: { name?: string; country?: string };
  teams?: { home?: { name?: string }; away?: { name?: string } };
  goals?: { home?: number | null; away?: number | null };
};

const LIVE_STATUSES = new Set(['1H', 'HT', '2H', 'ET', 'BT', 'P', 'LIVE', 'INT', 'SUSP']);
const FINISHED_STATUSES = new Set(['FT', 'AET', 'PEN']);

export async function GET() {
  const apiKey = process.env.API_FOOTBALL_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API_FOOTBALL_KEY is not configured', matches: [] }, { status: 503 });
  }

  const date = new Date().toISOString().slice(0, 10);
  const url = `https://v3.football.api-sports.io/fixtures?date=${date}`;

  try {
    const upstream = await fetch(url, {
      headers: { 'x-apisports-key': apiKey },
      next: { revalidate: 300 },
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: `Football data provider returned ${upstream.status}`, matches: [] }, { status: 502 });
    }

    const data = await upstream.json();
    if (data.errors && Object.keys(data.errors).length > 0) {
      return NextResponse.json({ error: 'Football data provider rejected the request', matches: [] }, { status: 502 });
    }

    const fixtures: ApiFixture[] = Array.isArray(data.response) ? data.response : [];
    const matches = fixtures.map((item, index) => {
      const statusCode = item.fixture?.status?.short ?? 'NS';
      const status = LIVE_STATUSES.has(statusCode) ? 'LIVE' : FINISHED_STATUSES.has(statusCode) ? 'FT' : 'UPCOMING';
      const kickoff = item.fixture?.date ? new Date(item.fixture.date) : null;
      const time = status === 'LIVE'
        ? (item.fixture?.status?.elapsed != null ? `${item.fixture.status.elapsed}'` : statusCode)
        : status === 'FT' ? 'FT'
        : kickoff && !Number.isNaN(kickoff.getTime()) ? kickoff.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }) : 'TBD';
      const home = item.teams?.home?.name ?? 'Home';
      const away = item.teams?.away?.name ?? 'Away';
      return {
        id: item.fixture?.id ?? index + 1,
        competition: item.league?.name ?? 'Football',
        country: item.league?.country ?? 'International',
        home, away,
        homeCode: home.slice(0, 3).toUpperCase(),
        awayCode: away.slice(0, 3).toUpperCase(),
        homeScore: item.goals?.home ?? undefined,
        awayScore: item.goals?.away ?? undefined,
        time, status, minute: status === 'LIVE' ? time : undefined,
      };
    });

    return NextResponse.json({ date, count: matches.length, matches });
  } catch {
    return NextResponse.json({ error: 'Unable to contact football data provider', matches: [] }, { status: 502 });
  }
}
