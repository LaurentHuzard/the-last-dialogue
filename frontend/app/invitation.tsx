import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import './invitation.css';

export const INVITATION_ART = '/siecles/la-table-des-absents.webp';
export const INVITATION_ALT = 'Sous des racines traversées de cuivre, ta main pose un dessin de fougère sur une vitre ambrée. Sélène, Ovi et Ada se penchent sur la même feuille.';

const SEEN_KEY = 'tld-invitation-seen-v1';
let seenHere = false;

export function hasSeenInvitation() {
  try { return seenHere || localStorage.getItem(SEEN_KEY) === '1'; }
  catch { return seenHere; }
}

export function rememberInvitation() {
  seenHere = true;
  try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* The in-memory flag lasts for this visit. */ }
}

const motionQuery = '(prefers-reduced-motion: reduce)';
function watchMotion(notify: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}
export function useReducedMotion() {
  return useSyncExternalStore(watchMotion, () => window.matchMedia(motionQuery).matches, () => true);
}

const shots = [
  { scene: 'leaf', label: '2026 · Carnet de terrain', quote: '« Les grenouilles couvrent le bruit de la pompe. »',
    detail: 'Sur l’autre face, une fougère à l’encre. Personne n’a signé.', duration: 6200 },
  { scene: 'council', label: '2235 · Sélène et Ovi', quote: '« Tu te souviens de ce bruit-là, Ovi ? »',
    detail: '« De la pompe, oui. On l’entend jusque dans les chambres. »', duration: 6000 },
  { scene: 'ada', label: 'Ada · Transmission vers 2026', quote: '« Et vous, qu’entendiez-vous ? »',
    detail: 'Ada pousse la fiche jusqu’au bord de la table. « Approchez. On vous a gardé une place. »', duration: 6600 },
] as const;

function watchVisibility(notify: () => void) {
  document.addEventListener('visibilitychange', notify);
  return () => document.removeEventListener('visibilitychange', notify);
}

export default function Invitation({ reduced, finish }: { reduced: boolean; finish: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [imageSettled, setImageSettled] = useState(false);
  const hidden = useSyncExternalStore(watchVisibility, () => document.hidden, () => false);
  const skip = useRef<HTMLButtonElement>(null);
  const remaining = useRef<number>(shots[0].duration);
  const shot = shots[index];
  const running = !reduced && !paused && !hidden && imageSettled;

  useEffect(() => {
    skip.current?.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) { if (event.key === 'Escape') finish(); }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [finish]);

  // Reset the reading time for a new panel only. Pause and tab switches keep the remaining time.
  useEffect(() => {
    remaining.current = shot.duration;
  }, [shot]);

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      if (index === shots.length - 1) finish();
      else setIndex(index + 1);
    }, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [index, running, finish]);

  return <main className="invitation" aria-label="Invitation au Dernier Dialogue">
    <div className={'invitation-frame frame-' + shot.scene}>
      <Image unoptimized priority width={1536} height={1024} src={INVITATION_ART} alt={INVITATION_ALT}
        onLoad={() => setImageSettled(true)} onError={() => setImageSettled(true)}
        className={'invitation-art art-' + shot.scene} style={{ animationPlayState: running ? 'running' : 'paused' }}/>
    </div>
    <article className="invitation-panel" aria-live="polite" aria-atomic="true">
      <p className="invitation-by">{shot.label}</p>
      <h1>{shot.quote}</h1>
      <p className="invitation-detail">{shot.detail}</p>
    </article>
    <button ref={skip} type="button" className="invitation-skip" onClick={finish} aria-label="Passer l’introduction">
      <span>Passer l’introduction <b aria-hidden="true">→</b></span>
    </button>
    <div className="invitation-controls">
      <span className="invitation-progress" aria-label={'Plan ' + (index + 1) + ' sur ' + shots.length}>
        {shots.map((s, i) => <i key={s.scene} data-current={index === i} />)}
      </span>
      {reduced ? <button type="button" onClick={() => index === shots.length - 1 ? finish() : setIndex(index + 1)}>
        {index === shots.length - 1 ? 'Ouvrir l’accueil' : 'Plan suivant'} →</button> :
        <button type="button" onClick={() => setPaused(p => !p)}>{paused ? 'Reprendre la lecture' : 'Mettre en pause'}</button>}
    </div>
  </main>;
}
