import type { Council, Piece } from './council.ts';
import type { Proposal, SessionStorage } from './offline-game.ts';

export const RAIN_PROTOCOL = {
  kind: 'publication',
  title: 'Mesurer la pluie sous les arbres',
  description: 'Sur des sites du réseau RENECOFOR, des forestiers recueillent la pluie sous le couvert et en terrain découvert. Ils comparent les quantités et la composition de l’eau. Notice de lecture du protocole de l’Office national des forêts.',
  limit: 'Cette méthode décrit un suivi sur des sites français. Elle ne situe aucun de ces sites à la Maison des crues et ne renseigne pas sur la fonction de ses bols.',
  source_url: 'https://www.onf.fr/renecofor/quest-ce-que-renecofor/+/2099::les-prises-de-mesures-et-observations-realisees.html',
} as const;

export function isRainProtocol(piece: Piece) {
  return piece.kind === 'publication' && piece.source_url === RAIN_PROTOCOL.source_url &&
    piece.title === RAIN_PROTOCOL.title && piece.description === RAIN_PROTOCOL.description && piece.limit === RAIN_PROTOCOL.limit;
}

export const histories = {
  selene: { name: 'Sélène', trade: 'Mandataire des passages', object: 'Une loupe sans verre',
    life: 'Au clos des Saules, elle suivait les pontes dans treize mares. L’année où le clos a obtenu sa protection, il en restait deux. Elle sait encore les treize noms.',
    ask: 'Pourquoi garder une loupe cassée ?',
    before: 'Le verre est chez une petite qui lit mal. Moi, je regarde par le cercle. Ça m’oblige à choisir ce que je laisse dehors.',
    after: 'Tu as écrit ce qui manque à ta pièce. Au clos, j’avais laissé la case vide. Le greffe a imprimé « néant ». Je te confierais le prochain relevé.' },
  ivo: { name: 'Ovi', trade: 'Permanence du réseau', object: 'Un torchon à carreaux rouges',
    life: 'Ovi a appris le réseau en portant la soupe à sa mère, bobineuse de nuit. En fin de garde, les doigts de porcelaine et de cuivre enveloppent chaque fusible dans un torchon. On peut enfin parler bas.',
    ask: 'Tu as déjà coupé le courant ici ?',
    before: 'Oui. Une fois, j’ai tiré la poignée des fours pour que la pompe reparte. Ma mère a perdu une fournée entière. On en a mangé les morceaux pendant huit jours.',
    after: 'Maintenant que tu as entendu le prix des heures, je peux te le dire. J’avais tourné la poignée avant que les ateliers répondent. Cette fois, je veux qu’on leur parle.' },
  ada: { name: 'Ada', trade: 'Archiviste du relais', object: 'Une signature en double',
    life: 'La voix d’Ada descend d’un service de lecture des crues. Elle a hérité des pauses de plusieurs lectrices, dont une rit doucement avant de dire les chiffres négatifs.',
    ask: 'Comment reconnais-tu ta propre voix ?',
    before: 'Je m’écoute dire « moins trois ». Quelqu’un rit. Je n’ai jamais su ce qui était drôle. C’est la partie que je préfère.',
    after: 'Tu as laissé une marge dans ton dépôt. J’y mettrais bien mon nom au crayon. Deux ordres contraires de 2191 portent ma signature et il me faut de la place pour les deux.' },
} as const;

export function confidence(id: keyof typeof histories, session: Council) {
  if (!session.archive) return histories[id].before;
  if (id === 'ada' && session.archive.review === 'defer') return 'Tu as demandé du temps pour relire. Je peux te montrer les deux ordres qui portent ma signature. Quand tu reviendras, je voudrais les lire à voix haute avec toi, même celui qui me donne tort.';
  if (id === 'ivo' && session.result && session.motion !== session.result.proposal) return 'Quand tu as changé le texte au scrutin, j’ai replié mon plan. Je le rouvrirai si tu reviens aux ateliers en parler devant l’équipe de nuit.';
  if (id === 'selene' && session.result?.passed && session.result.proposal === 'construction') return 'Viens voir la tranchée quand la pluie l’aura remplie. Tu as voté la ligne. J’aimerais que quelqu’un de la table soit encore là pour compter avec moi.';
  return histories[id].after;
}

export function archiveReading(piece: Piece) {
  if (isRainProtocol(piece)) return 'Sélène décroche un bol. Sous l’anse, un C. Elle en trouve un autre, marqué D. « Couvert, découvert ? On pourrait refaire le geste demain. » Ovi retourne le bol. Une cuillère en a usé le fond. Les deux usages ont pu se succéder.';
  if (piece.kind === 'scenario' && piece.title === 'Le carnet de lisière') return 'Sélène suit du doigt les traces jusqu’au ruisseau. Un des deux bols pend justement sur cette sente. Ovi le remonte d’un cran pour laisser passer les bêtes. Personne ici n’avait pensé que la hauteur du crochet pouvait avoir une histoire.';
  if (piece.kind === 'scenario') return 'Ovi relit la garde à voix basse. Au mot « panne », une aide-soignante montre l’éclat bleu au fond du bol. « Ma grand-mère tapait là pour nous appeler. » Sélène demande à quelle date. L’aide-soignante garde le bol en main.';
  if (piece.kind === 'observation') return 'Ada te demande de montrer où tu te tenais quand tu as observé cela. Sur son plan de 2235, elle dessine aussi la place de la personne qui aurait pu voir les bols. Pour la première fois, la légende comporte un témoin et un blanc.';
  return 'Ada dispose deux fiches côte à côte, celle de ton document et celle des bols. « De la première je peux nommer la provenance déclarée. De la seconde, je connais seulement la main qui a recopié la légende. » Elle ménage un espace entre les fiches.';
}

export const dawns: Record<Proposal | 'rejected', string> = {
  compromise: 'Au seuil, un bol tinte à l’heure où la forge ouvrait. Ovi a le temps de le décrocher. La salle de soins est éclairée. Deux ouvrières aux mains propres prennent leur café sur la marche. « Et demain soir ? » demande la plus jeune. Ovi s’assied avec elles.',
  construction: 'Une lumière fixe tombe de la salle de soins. Sélène remplit un bol au robinet et descend jusqu’au ruban de terre nue. Du vieux passage, elle aperçoit l’autre rive. Il lui faudra trouver où poser le pied pour y revenir.',
  sanctuary: 'Quelqu’un a passé le ruban rouge dans l’anse d’un bol et noué le tout au clou de la porte. Au pied de l’aulne, le sol est souple. Dans la cour, Ovi et la garde du matin portent un bidon à deux.',
  rejected: 'Les deux bols sont à leur crochet. Sous le trait rouge, une enfant a écrit à la craie « jusqu’à quand ? ». À chaque démarrage du groupe, les anses se touchent. Ada laisse tourner l’enregistrement dix secondes de plus.',
};

export const JOURNAL_KEY = 'tld-chapter-journal-v1';
type Page = { id: string; piece: string; proposal: Proposal; support: number; passed: boolean };
const validProposals = ['compromise', 'sanctuary', 'construction'];
export function readPages(store: SessionStorage): Page[] {
  const raw = store.getItem(JOURNAL_KEY);
  if (raw === null) return [];
  if (raw.length > 24000) throw Error('Carnet illisible.');
  const data = JSON.parse(raw);
  if (data?.version !== 1 || !Array.isArray(data.pages) || data.pages.length > 12 ||
    !data.pages.every((p: Page) => p && typeof p.id === 'string' && /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(p.id) &&
      typeof p.piece === 'string' && p.piece.length <= 120 && validProposals.includes(p.proposal) &&
      Number.isInteger(p.support) && p.support >= 0 && p.support <= 4 && p.passed === (p.support >= 3))) throw Error('Carnet illisible.');
  return data.pages;
}

/** Write a short entry alongside the receipt. A damaged optional journal must never block a vote. */
export function rememberCouncil(store: SessionStorage, session: Council) {
  if (!session.result || !session.archive) return;
  let pages: Page[];
  try { pages = readPages(store); } catch { return; }
  if (pages.some(p => p.id === session.id)) return;
  const { proposal, support, passed } = session.result;
  pages.push({ id: session.id, piece: session.archive.title, proposal, support, passed });
  store.setItem(JOURNAL_KEY, JSON.stringify({ version: 1, pages: pages.slice(-12) }));
}
