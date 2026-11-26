# Ce que l’Assemblée nous a appris

**L’Assemblée est la première page du roman.** En février, le tour s’achevait sur un paragraphe qu’une intelligence adressait à l’autre. À la Maison des crues, il s’achève sur un vote dont Ovi et Sélène vivront le lendemain. Le détour nous a donné des gens que le lecteur connaît assez pour s’inquiéter de ce que d’autres écriront à leur sujet. L’élément encore à construire est le retour du dossier entre les mains de celui qui a demandé l’enquête.

## Trois états à comparer

| Question | Graine de février | Assemblée des Échos du Vivant et préversion des Siècles effacés | Arbitrage pour le méta-jeu |
| --- | --- | --- | --- |
| Qui raconte ? | Deux intelligences qui survivent aux humains et se disputent leur héritage. | Sélène, Ovi et Ada répondent à un délégué humain dans une civilisation habitée. Ce conseil occupe tout le premier plan. | **Garder** ces trois personnes dans leur propre histoire. Introduire ensuite les Légataires qui relisent cette séance depuis un avenir plus lointain. |
| Qu’emporte le joueur ? | Un passage de roman que son intention a aidé à écrire. | Un résultat de vote, ses raisons et un lendemain. Le journal conserve un résumé des séances. Écart majeur d’objet final. | **Prolonger** le procès-verbal par une correspondance à deux voix, annotable et attribuée. Garder la possibilité de relire exactement quelle action a eu quel effet. |
| À quoi sert la recherche ? | Étayer ou ébranler une réponse philosophique. | Une pièce et sa réserve entrent au dossier. Une contre-lecture demandée infléchit le scrutin. Parenté forte. | **Garder** provenance, doute et contradiction. Ouvrir la collecte aux sensations, mots et gestes. Faire porter l’effet sur ce que le correspondant ose désormais écrire ou entreprendre. |
| Qui agit sur le temps ? | Les deux voix reconstruisent après coup une catastrophe accomplie. | Enquêter en 2026 change la décision de 2235. Les événements réels restent acquis. | **Étendre** ce pont. Le livre distingue la première chronologie et les bifurcations fictives que le joueur rend possibles. |
| Où se joue la partie ? | Un graphe de recherche et d’écriture, pensé pour des tours alternés. | Android embarque un moteur et une sauvegarde, MUE est facultatif. Le prototype web FastAPI a sa propre session. Apport de production important. | **Garder** le fonctionnement local, la reprise et l’attribution des voix. Reprendre l’atelier multi-agent comme une des trois manières de fabriquer la page. |
| Qu’est-ce qui donne envie d’y revenir ? | Un contradicteur qui se souvient et peut reconnaître sa propre faute. | La BD éco-punk, les bols ébréchés, le linge d’Ovi, la lumière d’une garde et le bruit d’une pompe donnent des choses précises à regretter. | **Garder** cette échelle sensible. S’asseoir d’abord à cette table avec Ovi. Plus tard, entendre deux voix discuter de ce que voulait dire son geste et pouvoir leur répondre « J’y étais ». |

La disparition des humains prend un sens précis quand on pense à Ovi. En voyant le registre, Ovi aurait pu leur dire qu’elles avaient mal lu son geste. Il faut que le joueur, depuis son présent, puisse leur faire éprouver de nouveau cette contradiction.

## Ce qui sort de la boucle centrale

- Réserver au chapitre de la forêt le corridor, ses règles de négociation et son scrutin. Dans un chapitre avancé, une enquête peut aboutir à une rétractation ou à une question qui reste ouverte pendant plusieurs séances.
- Retirer le mépris automatique de la chair ou du métal, l’explication finale écrite d’avance et l’idée qu’un camp doive moralement gagner. Garder des responsabilités vérifiables dans la fiction, y compris quand une voix en porte davantage.
- Retirer de l’accès au livre l’obligation de disposer d’un service de recherche, d’attendre une semaine ou de se faire noter par un LLM. Le duel porte sur une enquête et peut partager son livre même en cas d’égalité. La chronique Journalist peut revenir comme pratique de coédition.
- Donner un registre propre au futur manuscrit. Une personne qui rouvre une ancienne sauvegarde doit retrouver **son** Assemblée avec son vote. Toute citation de cette séance dans un livre conserve sa provenance et passe par un choix explicite.

## État sur lequel repose le bilan

Le `main` du dépôt d’origine `dhuzard/the-last-dialogue` et le commit de février conservé dans le dépôt LaurentHuzard ont la même révision `19c309c`. Le graphe prépare une requête, utilise Tavily si configuré et produit un résultat simulé en son absence. Il instancie aussi un outil arXiv. Le chemin de recherche exécuté par ce code utilise Tavily. L’accumulation des paragraphes à l’écran et le point de reprise en mémoire ne constituent pas encore un livre versionné, partagé et conservé entre redémarrages. [Code de février](https://github.com/dhuzard/the-last-dialogue/blob/19c309cfe8f6d5edeaf6e0df3815b078f3a914a9/backend/graph.py)

Dans LaurentHuzard, la négociation arrive en octobre (`771aefc`). La séance solo des Échos du Vivant est fusionnée sur `main` (`36baa6d`). Les Siècles effacés, Ovi et l’invitation illustrée sont relus sur la préversion **locale** `0b4bbce`. Les parcours et leurs résultats sont consignés dans les documents de ces éditions. Le génome et le pilote papier proposent la suite. [Contrat de séance](vision-v1.md) · [Bible et essais de la V0.3.2](les-siecles-effaces.md) · [Génome](../GENOME.md)
