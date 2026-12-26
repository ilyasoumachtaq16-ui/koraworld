'use client';

import { useEffect, useState } from 'react';
import { Bell, ChevronDown, ChevronRight, Globe2, Menu, Search, Star, Trophy } from 'lucide-react';
import MatchCard from '@/components/MatchCard';
import { leagues, matches as demoMatches, table } from '@/lib/data';

export default function Home() {
  const [matches, setMatches] = useState(demoMatches);
  const [dataState, setDataState] = useState<'loading' | 'live' | 'demo' | 'empty'>('loading');

  useEffect(() => {
    let active = true;
    const loadFixtures = async () => {
      try {
        const response = await fetch('/api/fixtures', { cache: 'no-store' });
        if (!response.ok) throw new Error('Fixtures unavailable');
        const payload = await response.json();
        if (!active) return;
        if (Array.isArray(payload.matches) && payload.matches.length > 0) {
          setMatches(payload.matches);
          setDataState('live');
        } else {
          setDataState('empty');
        }
      } catch {
        if (active) setDataState('demo');
      }
    };
    loadFixtures();
    const timer = window.setInterval(loadFixtures, 300000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  const live = matches.filter(m => m.status === 'LIVE');
  const upcoming = matches.filter(m => m.status === 'UPCOMING');
  const results = matches.filter(m => m.status === 'FT');
  return <main>
    <div className="top-strip"><div className="container top-inner"><span>⚽ The world of football, in one place</span><span><Globe2 size={14}/> Global coverage <span className="top-dot">·</span> English <ChevronDown size={13}/></span></div></div>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href="#top"><span className="brand-icon">K</span><span>Kora<span>World</span><small>EVERY MATCH. EVERY MOMENT.</small></span></a>
      <nav className="main-nav"><a className="active" href="#matches">Scores</a><a href="#fixtures">Fixtures</a><a href="#leagues">Leagues</a><a href="#table">Standings</a><a href="#news">News</a></nav>
      <div className="header-actions"><button className="icon-button" aria-label="Search"><Search size={19}/></button><button className="icon-button" aria-label="Notifications"><Bell size={19}/></button><button className="menu-button" aria-label="Menu"><Menu size={20}/></button><button className="follow-button">Follow teams <Star size={14}/></button></div>
    </div></header>

    <section className="hero" id="top"><div className="container hero-inner"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR GLOBAL FOOTBALL HUB</div><h1>Football lives<br/><em>here.</em></h1><p>Live scores, fixtures and match insights from leagues around the world. Every moment, all in one place.</p><div className="hero-actions"><a className="primary-button" href="#matches">Explore live scores <ChevronRight size={17}/></a><a className="text-button" href="#leagues">Browse competitions</a></div><div className="hero-trust"><span><i/> Live match centre</span><span><i/> Global competitions</span><span><i/> Fast updates</span></div></div><div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="hero-ball">⚽</div><div className="floating-score score-one"><span className="mini-live">● LIVE</span><b>ARS <strong>2 — 1</strong> CHE</b><small>67' · Premier League</small></div><div className="floating-score score-two"><span className="mini-upcoming">UP NEXT</span><b>RMA <strong>20:00</strong> SEV</b><small>La Liga · Today</small></div><div className="visual-caption"><Trophy size={15}/> FOLLOW THE GAME, YOUR WAY</div></div></div></section>

    <section className="container" style={{paddingTop: 12}}><div role="status" style={{fontSize: 13, color: dataState === 'live' ? '#16834a' : '#64748b'}}>{dataState === 'loading' ? 'Connecting to live football data…' : dataState === 'live' ? '● Fixtures powered by API-Football · refreshed every 5 minutes' : dataState === 'empty' ? 'No fixtures returned for today. Check upcoming match dates.' : 'Live data is temporarily unavailable. Showing preview data.'}</div></section>

    <section className="container quick-stats"><div><span className="stat-icon blue">◉</span><span><b>Live match centre</b><small>Follow the action</small></span></div><div><span className="stat-icon violet">▤</span><span><b>Global competitions</b><small>Top leagues worldwide</small></span></div><div><span className="stat-icon green">↗</span><span><b>Match statistics</b><small>More than just scores</small></span></div><div><span className="stat-icon orange">☆</span><span><b>Your favourites</b><small>Teams you care about</small></span></div></section>

    <section className="container content-grid" id="matches"><div className="main-column">
      <div className="section-heading"><div><div className="eyebrow small-eyebrow">DON'T MISS A MOMENT</div><h2>Match centre <span className="live-count">{live.length} LIVE</span></h2><p>Today’s action from around the football world.</p></div><a className="view-link" href="#fixtures">All matches <ChevronRight size={16}/></a></div>
      <div className="filter-row"><button className="filter-chip selected">All matches</button><button className="filter-chip">Live <span className="tiny-live"/></button><button className="filter-chip">Upcoming</button><button className="filter-chip">Finished</button><button className="date-chip">Today <ChevronDown size={14}/></button></div>
      <div className="match-list">{live.map(m => <MatchCard key={m.id} match={m}/>)}{upcoming.slice(0, 1).map(m => <MatchCard key={m.id} match={m}/>)}</div>
      <div className="section-heading fixtures-heading" id="fixtures"><div><div className="eyebrow small-eyebrow">PLAN YOUR DAY</div><h2>Coming up</h2><p>Upcoming fixtures to add to your watchlist.</p></div><a className="view-link" href="#fixtures">Full schedule <ChevronRight size={16}/></a></div>
      <div className="match-list compact-list">{upcoming.slice(1).map(m => <MatchCard key={m.id} match={m}/>)}</div>
      <div className="section-heading results-heading"><div><div className="eyebrow small-eyebrow">THE FINAL WHISTLE</div><h2>Latest results</h2></div><a className="view-link" href="#results">All results <ChevronRight size={16}/></a></div>
      <div className="match-list compact-list" id="results">{results.map(m => <MatchCard key={m.id} match={m}/>)}</div>
    </div><aside className="side-column">
      <div className="side-card leagues-card" id="leagues"><div className="side-title"><h3>Popular leagues</h3><button aria-label="See leagues"><ChevronRight size={17}/></button></div>{leagues.map((l, i) => <a className="league-row" href="#matches" key={l.name}><span className="league-mark">{l.mark}</span><span><b>{l.name}</b><small>{l.country}</small></span><ChevronRight size={15}/></a>)}<a className="all-leagues" href="#leagues">Explore all competitions <ChevronRight size={15}/></a></div>
      <div className="side-card table-card" id="table"><div className="side-title"><div><h3>Premier League</h3><small>2025 / 26 · Standings preview</small></div><Trophy size={19}/></div><div className="table-head"><span>#</span><span>Club</span><span>P</span><span>GD</span><span>Pts</span></div>{table.map(t => <div className="table-row" key={t.pos}><span className={t.pos < 5 ? 'position top-position' : 'position'}>{t.pos}</span><b>{t.club}</b><span>{t.played}</span><span>{t.gd}</span><strong>{t.pts}</strong></div>)}<a className="all-leagues" href="#table">Full standings <ChevronRight size={15}/></a></div>
      <div className="promo-card"><div className="promo-ball">⚽</div><span>THE GAME, YOUR WAY</span><h3>Make it<br/>your world.</h3><p>Your teams. Your leagues. Your football.</p><a href="#top">Discover KoraWorld <ChevronRight size={15}/></a></div>
    </aside></section>

    <section className="news-band" id="news"><div className="container news-inner"><div><div className="eyebrow small-eyebrow">MORE THAN THE SCORE</div><h2>The beautiful game,<br/>beyond 90 minutes.</h2><p>Stories, team updates and match insights — coming soon to KoraWorld.</p></div><div className="news-placeholder"><span>KW</span><div><b>Football, connected.</b><small>News and editorial coverage will be added in a future release.</small></div></div></div></section>
    <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="#top"><span className="brand-icon">K</span><span>Kora<span>World</span><small>EVERY MATCH. EVERY MOMENT.</small></span></a><p>Your global home for football scores, fixtures and statistics.</p><div className="footer-links"><a href="#matches">Scores</a><a href="#fixtures">Fixtures</a><a href="#leagues">Leagues</a><a href="#table">Standings</a><a href="#news">News</a></div></div><div className="container footer-bottom"><span>© 2026 KoraWorld. All rights reserved.</span><span>Football data availability depends on the connected data provider.</span></div></footer>
  </main>;
}
