import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type Ref } from 'react';
import Invitation, { hasSeenInvitation, INVITATION_ALT, INVITATION_ART, rememberInvitation, useReducedMotion } from './invitation';
import type { Council } from '../lib/council';
import './game-home.css';

const bookmarks = {
  investigation: 'Sélène et Ovi attendent ta pièce sur la lisière ou le dispensaire.',
  motion: 'Ta pièce est sur la table. Quelle motion veux-tu défendre ?',
  vote: 'La négociation est close. Il reste à déposer ton bulletin.',
  finished: 'Le conseil a voté. Les quatre voix et le lendemain du scrutin sont consignés.',
};

type Props = {
  heading: Ref<HTMLHeadingElement>;
  autoPlay: boolean;
  session: Council | null;
  loaded: boolean;
  error: string;
  retry: (() => void) | null;
  open: () => void;
};

export default function GameHome({ heading, autoPlay, session, loaded, error, retry, open }: Props) {
  const [view, setView] = useState<'auto' | 'reading' | 'home'>('auto');
  const reduced = useReducedMotion();
  const enter = useRef<HTMLAnchorElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const playing = view === 'reading' ||
    (view === 'auto' && autoPlay && loaded && !session && !error && !reduced && !hasSeenInvitation());
  const finish = useCallback(() => {
    rememberInvitation();
    restoreFocus.current = true;
    setView('home');
  }, []);
  useEffect(() => {
    if (!playing && restoreFocus.current) {
      restoreFocus.current = false;
      (enter.current ?? replay.current)?.focus({ preventScroll: true });
    }
  }, [playing]);

  if (playing) return <Invitation reduced={reduced} finish={finish}/>;

  const label = retry ? 'Réessayer la lecture' : error ? 'Ouvrir la récupération' :
    session?.result ? 'Relire le verdict' : session ? 'Reprendre ma partie' : 'Entrer à l’Assemblée';
  return <main className="game-home">
    <div className="home-sheet">
      <header className="home-masthead">
        <span>OctoMUE <i>Game Studio</i></span>
        <span>Les siècles effacés</span>
      </header>
      <section className="home-spread" aria-labelledby="game-title">
        <figure className="home-illustration">
          <Image unoptimized priority src={INVITATION_ART} width={1536} height={1024}
            alt={INVITATION_ALT}/>
          <figcaption><span>La table des absents</span><span>Assemblée · 2235</span></figcaption>
        </figure>
        <div className="home-opening">
          <h1 id="game-title" ref={heading} tabIndex={-1}>The Last <br/><em>Dialogue</em></h1>
          <p className="home-chapter">Chapitre I · Ce dont les arbres se souviennent</p>
          <p className="home-premise">{session ? bookmarks[session.phase] : 'Le dernier dialogue, c’est la parole donnée aux absents avant le vote. En 2235, tu portes celle de 2026.'}</p>
          {!loaded ? <p role="status" className="home-loading">Ouverture du registre local…</p> :
            <>
              {error && <p role="alert" className="home-error">{error}</p>}
              {retry ? <button type="button" className="home-enter" onClick={retry}>{label}</button> :
                <a ref={enter} className="home-enter" href="#chapitre" onClick={open}>{label}<span aria-hidden="true">→</span></a>}
              <button ref={replay} type="button" className="home-replay" onClick={() => setView('reading')}>Voir l’invitation</button>
            </>}
        </div>
      </section>
      <footer className="home-colophon">
        <span>Campagne solo · Jouable hors ligne</span>
        {process.env.NEXT_PUBLIC_ANDROID_BUILD !== '1' && <Link href="/archives-du-present">Archives du Présent · prototype web</Link>}
      </footer>
    </div>
  </main>;
}
