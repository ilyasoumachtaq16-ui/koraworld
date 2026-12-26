import { Match } from '@/lib/data';

export default function MatchCard({ match }: { match: Match }) {
  return <article className="match-card">
    <div className="match-meta"><span>{match.competition}</span><span className={match.status === 'LIVE' ? 'live-label' : 'match-status'}>{match.status === 'LIVE' ? `● ${match.minute}` : match.status === 'FT' ? 'Full time' : match.time}</span></div>
    <div className="team-line"><span className="team-crest">{match.homeCode.slice(0, 1)}</span><strong>{match.home}</strong><b className="score">{match.status === 'UPCOMING' ? '–' : match.homeScore}</b></div>
    <div className="team-line"><span className="team-crest away">{match.awayCode.slice(0, 1)}</span><strong>{match.away}</strong><b className="score">{match.status === 'UPCOMING' ? '–' : match.awayScore}</b></div>
    <div className="match-footer"><span>Match centre</span><span>›</span></div>
  </article>;
}
