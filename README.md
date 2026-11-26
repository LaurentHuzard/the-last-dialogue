# The Last Dialogue

Pendant la panne, le dispensaire a remis les stérilisations au matin. Ovi a laissé une ligne dans le registre de garde. Sélène déplie une carte de la lisière. Demain, il faudra dire par où passe le câble. Quelle pièce de ton époque voudrais-tu poser sur leur table ?

**Version logicielle jouable · Les siècles effacés (V0.3).** Deux bols d’émail pendent à la porte de la Maison des crues. Ada reconnaît sur une fiche de 2026 le dessin que les habitants de 2235 prennent pour un souvenir du dispensaire. À toi d’examiner les deux récits, de rapporter une pièce et de revenir au seuil après le scrutin. [Bible narrative et premier chapitre](docs/les-siecles-effaces.md)

## Jouer

| Entrée | Règles et sauvegarde | Voix générées, facultatives |
| --- | --- | --- |
| APK Android, écran d’accueil | Campagne solo TypeScript embarquée. Dossier et procès-verbal en stockage privé WebView. Hors ligne dès l’installation. | Android contacte directement llama.cpp sur MUE via HTTPS Tailscale Serve. Clé en mémoire. |
| Navigateur, `/` (accueil) et `/assemblee/` (chapitre) | Même campagne et même moteur. Stockage local lié à l’origine du site. | Même connecteur, si cette origine est admise par le routeur privé. |
| Navigateur, `/archives-du-present/` | Prototype V1 indépendant. FastAPI conserve les sessions dans la mémoire de son processus. | Narrateur Python facultatif. Le mode scénarisé fonctionne sans clé. |

Pour jouer immédiatement sur une machine de développement (Node 22+) :

~~~sh
cd frontend
npm ci
npm run dev
~~~

Ouvrir [l’invitation au Dernier Dialogue](http://localhost:3000/). Pour le prototype V1, démarrer également FastAPI dans un autre terminal.

~~~sh
cd backend
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --host 127.0.0.1 --port 8080
~~~

Le prototype à [l’entrée des Archives du Présent](http://localhost:3000/archives-du-present/) utilise `NEXT_PUBLIC_API_URL` (par défaut `http://localhost:8080`). Avec Docker, `docker compose up --build` construit les deux services. Pour activer son narrateur, la configuration optionnelle `OPENAI_API_KEY` appartient au serveur Python. La campagne locale fonctionne entièrement sans compte ni service payant.

## Démo et validation

Regarder l’invitation ou la passer d’un clic. À l’accueil, choisir « Entrer à l’Assemblée » pour recevoir la transmission d’Ada, choisir les voix scénarisées et lire le carnet de lisière. Explorer la Maison des crues pour parler aux délégués. Verser la pièce avec réserve, négocier le corridor alternatif et le soutenir. Les quatre bulletins et le coût pour les ateliers sont relisibles après fermeture. Les autres chemins, les origines et les prochaines missions figurent dans le [contrat de séance](docs/vision-v1.md).

~~~sh
cd backend
python -m pip install -r requirements-dev.txt
python -m unittest discover -s tests -v
python -m compileall -q .
cd ../frontend
npm ci
node --experimental-strip-types --test tests/*.test.mjs
npm run lint
npm run build
ANDROID_BUILD=1 NEXT_PUBLIC_ANDROID_BUILD=1 npm run build
~~~

Les cas communs dans `fixtures/council-votes.json` exercent les seuils de vote V1 des deux moteurs. La nouvelle séquence d’enquête et de contre-lecture appartient à la campagne locale. L’ancienne partie Android migre dans un registre consultable qui préserve ses pièces, échanges et verdict éventuel. Une V1 en cours ouvre la nouvelle enquête avec son historique. Une sauvegarde illisible déclenche une récupération explicite. Les sources et observations restent déclaratives.

La CI valide les règles, le transport simulé, les routes Python, le lint et le build web. Le workflow Android construit et inspecte l’APK debug. Pour l’export et le test sur appareil, consulter le [guide Android](android/README.md) et le [protocole MUE](docs/mue-tailscale.md).

<details>
<summary>Carnet de création · contient les révélations des chapitres suivants</summary>

La Maison des crues ouvre le roman. Le génome situe le conseil dans l’histoire longue du livre. Les enquêtes et le feuillet du bac sont des propositions à jouer sur papier. [Génome de création](GENOME.md) · [Bilan de l’Assemblée](docs/bilan-assemblee.md) · [Trois enquêtes des Légataires](docs/enquetes-des-legataires.md) · [Les douze billets](docs/premier-feuillet.md)

</details>
