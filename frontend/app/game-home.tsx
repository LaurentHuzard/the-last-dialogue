import Image from 'next/image';
import Link from 'next/link';
import type { Ref } from 'react';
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
  session: Council | null;
  loaded: boolean;
  error: string;
  retry: (() => void) | null;
  open: () => void;
};

export default function GameHome({ heading, session, loaded, error, retry, open }: Props) {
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
          <Image unoptimized priority src="/siecles/maison-des-crues.webp" width={1536} height={1024}
            alt="Deux bols d’émail pendent près des racines qui soulèvent les marches. Au-dessus de la fenêtre ambrée, un renard veille près du linge qui sèche."/>
          <figcaption><span>Maison des crues</span><span>Territoires vivants · 2235</span></figcaption>
        </figure>
        <div className="home-opening">
          <h1 id="game-title" ref={heading} tabIndex={-1}>The Last <br/><em>Dialogue</em></h1>
          <p className="home-chapter">Chapitre I · Ce dont les arbres se souviennent</p>
          <p className="home-premise">{session ? bookmarks[session.phase] : 'Cette nuit, Ada a retrouvé une archive de 2026. Demain, on vote sur le sort de la forêt.'}</p>
          {!loaded ? <p role="status" className="home-loading">Ouverture du registre local…</p> :
            <>
              {error && <p role="alert" className="home-error">{error}</p>}
              {retry ? <button type="button" className="home-enter" onClick={retry}>{label}</button> :
                <a className="home-enter" href="#chapitre" onClick={open}>{label}<span aria-hidden="true">→</span></a>}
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
