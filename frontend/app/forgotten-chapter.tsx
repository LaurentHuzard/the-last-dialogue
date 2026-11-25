import Image from 'next/image';
import { useRef, useEffect, type Ref } from 'react';
import type { Council, Piece } from '../lib/council';
import type { DelegateId } from '../lib/agent-game';
import { archiveReading, confidence, dawns, histories, readPages } from '../lib/forgotten-earth';
import { storyStore } from '../lib/durable-council';

const portraitPlates = {
  selene: { file: 'selene', description: 'Sélène, les cheveux gris et bouclés, observe une feuille à côté de sa loupe.' },
  ivo: { file: 'ovi', description: 'Ovi sourit en enveloppant un fusible dans un torchon à carreaux rouges, de sa main de porcelaine articulée de cuivre.' },
  ada: { file: 'ada', description: 'Ada, au visage de porcelaine fissurée, porte une main à son écouteur. Deux bobines tournent derrière son épaule.' },
};

export function Portrait({ delegate, size = 64, full = false }: { delegate: DelegateId; size?: number; full?: boolean }) {
  const plate = portraitPlates[delegate];
  return <Image unoptimized src={'/siecles/' + plate.file + '.webp'} alt={full ? plate.description : ''}
    width={full ? 900 : size} height={full ? 900 : size} className={full ? 'chapter-plate' : 'chapter-portrait'} />;
}

export function Arrival({ heading, received, receive }: { heading: Ref<HTMLHeadingElement>; received: boolean; receive: () => void }) {
  const transmission = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (received) transmission.current?.focus(); }, [received]);
  return <>
    <div className="chapter-cover">
      <Image unoptimized priority src="/siecles/maison-des-crues.webp" width={1536} height={1024}
        alt="Un aulne enserre la station de béton au bord de l’eau. Sous le relais, une fenêtre éclairée. Deux bols pendent au premier plan." />
      <div className="chapter-cover-title"><p>Les siècles effacés · Chapitre I</p><h1 ref={heading} tabIndex={-1}>Ce dont les arbres<br/><em>se souviennent</em></h1></div>
    </div>
    <div className="chapter-arrival"><p className="council-kicker">2235 · Maison des crues</p>
      <p className="council-lead">Il reste peu de témoins du monde d’avant. Les arbres, eux, étaient déjà là.</p>
      <p>À la porte du dispensaire, deux bols en émail se touchent quand le groupe de secours démarre. Les gens d’ici savent à l’oreille s’il tiendra jusqu’au matin. Demain, l’Assemblée se prononce sur le câble qui doit traverser la forêt.</p>
      {!received && <button className="primary-action chapter-receive" onClick={receive}>Recevoir la transmission d’Ada</button>}
    </div>
    {received && <Transmission heading={transmission}/>}
  </>;
}

function Transmission({ heading }: { heading?: Ref<HTMLHeadingElement> }) {
  return <article className="chapter-transmission"><Portrait delegate="ada" size={60} />
      <div><p className="council-kicker">Relais des territoires vivants · 23 h 16</p>
        <h2 ref={heading} tabIndex={-1}>Ada, à voix basse</h2>
        <p>« J’ai retrouvé une fiche dans la doublure d’un registre. Le dernier lecteur a écrit 2026 au crayon. Sur le dessin, il y a deux récipients, comme ceux de notre porte. »</p>
        <p>« Avant de voter, délégué, j’aimerais que vous m’aidiez à comprendre quelque chose. Votre époque savait-elle vraiment ce qu’elle était en train de perdre ? »</p>
        <p className="council-note">Transcription du relais · fiction de 2235</p>
        <details><summary>Écouter l’indicatif du relais (5 s)</summary>
          <audio controls preload="none" src="/siecles/indicatif.ogg" aria-label="Indicatif de la Maison des crues"/>
          <p className="council-note">Un groupe ronronne. Deux notes d’émail se répondent. La première revient, plus faible.</p>
        </details>
      </div></article>;
}

function Witnesses({ session }: { session: Council }) {
  return <section className="chapter-witnesses"><h3>Au seuil, en aparté</h3>
    {(['selene', 'ivo', 'ada'] as const).map(id => {
      const person = histories[id];
      return <details key={id} className="chapter-witness">
        <summary><Portrait delegate={id} size={50}/><span><b>{person.name}</b><small>{person.trade}</small></span></summary>
        <div className="witness-spread"><Portrait delegate={id} full/><p>{person.life}</p></div>
        <details className="chapter-aside"><summary>{person.ask}</summary>
          <p><b>{person.name}</b> · « {confidence(id, session)} »</p></details>
      </details>;
    })}
  </section>;
}

export function Margin({ piece }: { piece: Piece }) {
  return <aside className="chapter-margin"><p className="council-kicker">2235 · Lecture de ta pièce</p>
    <h3>Dans la marge d’Ada</h3><p>{archiveReading(piece)}</p><small>Interprétation fictive à la Maison des crues.</small></aside>;
}

const proposalNames = { sanctuary: 'Sanctuaire', compromise: 'Corridor alternatif', construction: 'Construction' };

export function PastPages() {
  let pages;
  try { pages = readPages(storyStore); } catch {
    return <p className="notice">Les anciennes pages du journal sont illisibles. Leur copie est conservée sur cet appareil. Le procès-verbal de la séance reste accessible.</p>;
  }
  if (!pages.length) return null;
  return <details className="council-fold"><summary>Feuilleter mon journal de délégué ({pages.length})</summary>
    <p className="council-note">Les douze derniers scrutins consignés sur cet appareil, du plus récent au plus ancien.</p>
    <ol className="chapter-pages">{[...pages].reverse().map(p => <li key={p.id}><b>{proposalNames[p.proposal]} · {p.support}/4 · {p.passed ? 'adoption' : 'rejet'}</b>
      <p>J’ai versé « {p.piece} » au dossier.</p><p>{dawns[p.passed ? p.proposal : 'rejected']}</p></li>)}</ol>
  </details>;
}

export function Fieldbook({ session }: { session: Council }) {
  return <details className="council-fold chapter-fieldbook"><summary>Explorer la Maison des crues</summary>
    <p className="council-kicker">Fragments du territoire · fiction</p>
    <details className="chapter-fragment"><summary>Retrouver l’arrivée et la transmission d’Ada</summary>
      <Image unoptimized loading="lazy" src="/siecles/maison-des-crues.webp" width={1536} height={1024} alt="Les deux bols de la Maison des crues, à la lisière du bois."/>
      <Transmission/>
    </details>
    <details className="chapter-fragment"><summary>2068 · Lire les marques sur le seuil</summary>
      <p>Sous trois traits de crue quelqu’un a gravé le prix d’une traversée en pains de seigle. Au temps des communes séparées, le bac faisait aussi bureau de poste. Aujourd’hui encore on dit « payer le pain » pour traverser, même quand personne ne demande rien.</p></details>
    <details className="chapter-fragment"><summary>2104 · Lire le premier appel nominal</summary>
      <p>Copie d’un appel. « Service de mesure ? » Silence. « Quel nom voulez-vous qu’on inscrive ? » Un grésillement, puis « Présente ». Le nom manque dans la copie. Au relais, on sert encore le repas de la permanence à une place vide.</p></details>
    <Witnesses session={session}/>
    {session.archive && <><details className="chapter-fragment"><summary>2191 · Confronter deux récits de la même nuit</summary>
      <p><b>Registre des bateliers, folio 8.</b> « 4 h 12. Ada a fait ouvrir la grille. Sept caisses au bac. Le toit prenait l’eau. » Le papier porte une auréole à hauteur du mot « ouvrir ».</p>
      <p><b>Lettre d’une bobineuse, conservée par les ateliers.</b> « À 4 h 12, la grille était encore soudée. J’entendais Ada répéter de garder les caisses à l’intérieur. » Au dos, une liste de personnes cherchant leur feuillet de paie.</p>
      <p>Chaque témoin a joint une bande. Les deux enregistrements portent le même hoquet de voix, à la fraction de seconde près. Quelqu’un a monté au moins une bande. Ada te demande de garder les deux feuillets.</p></details>
      {session.phase !== 'motion' && <Margin piece={session.archive}/>}</>}
    {session.motion && <details className="chapter-fragment"><summary>2147 · Déplier le Pacte du Vivant</summary>
      <p>Le pacte local accorde à la lisière une adresse où recevoir ses convocations. Le facteur les glisse sous la pierre plate du seuil. Au dos du premier pli, une autre main a demandé qui paierait la tournée après l’hiver. Personne n’a effacé la question.</p></details>}
    <p className="council-note">Les pièces que tu rapportes et les motions discutées ouvrent d’autres feuillets.</p>
  </details>;
}

export function Homecoming({ session }: { session: Council }) {
  if (!session.result) return null;
  return <section className="chapter-homecoming"><p className="council-kicker">Maison des crues · le matin suivant</p>
    <h3>Les bols à la porte</h3><p>{dawns[session.result.passed ? session.result.proposal : 'rejected']}</p></section>;
}
