# Android · Les siècles effacés

L'application est une WebView Android emballant le frontend Next.js exporté
en fichiers statiques. Les règles et les archives résident localement dans
la WebView. Le mode **Agents LLM** parle maintenant **directement** à
llama.cpp sur MUE via une adresse HTTPS Tailscale Serve : **pas de FastAPI
pour la version Android**.

## Télécharger une build

Dans la PR de la campagne ou dans [Android debug APK](https://github.com/LaurentHuzard/the-last-dialogue/actions/workflows/android-apk.yml),
ouvre le dernier workflow **Android debug APK** réussi et télécharge
l'artifact `the-last-dialogue-android-debug`. Après extraction du ZIP,
installe `app-debug.apk`. Les clés de signature debug peuvent changer
entre les builds : si Android refuse une mise à jour pour problème de
signature, il faudra désinstaller l'ancien build, ce qui efface les
parties sauvegardées localement. La migration V1 nécessite que les données WebView soient toujours présentes. Garde l’ancienne installation si tu veux conserver une partie et que les signatures diffèrent.

## L’invitation au Dernier Dialogue

La version 0.3.2 (code Android 11) ouvre la table de l’Assemblée. À la première visite, trois plans silencieux déroulent l’invitation en environ 19 secondes. Un toucher sur l’image ou le texte, le bouton « Passer l’introduction » ou Échap ramènent à l’accueil. La lecture peut être mise en pause. Après avoir passé ou terminé la séquence, « Voir l’invitation » permet de la rejouer. Avec les animations réduites, l’accueil apparaît directement et les plans se lisent à ton rythme. « Entrer à l’Assemblée » donne la parole à Ada. Lorsqu’une séance existe sur cet appareil, « Reprendre ma partie » ramène à sa phase courante. Après le scrutin, « Relire le verdict » ouvre les voix et leur conséquence. Le lien « Accueil » est accessible au clavier. L’ancienne promesse enregistrée sous le nom d’Ivo se relit au nom d’Ovi. Les archives personnelles conservent leur texte.

## Jeu avec ou sans MUE

- **Sans LLM** : entièrement local, sans connexion, sans requête réseau
  générée par le jeu. Deux échanges scénarisés, une enquête, une motion et un scrutin avec épilogue relisible.
- **Agents LLM** : choisir une URL HTTPS Tailscale Serve et un modèle de `/v1/models`. Une réplique de test permet de vérifier la génération. Les scènes utilisent le même dossier et le même scrutin. À la reprise, saisir de nouveau la clé pour les futurs échanges ou poursuivre en voix scénarisées. Les deux délibérations déjà enregistrées restent consultables.
- Les personnages n'ont pas accès aux outils de MUE, n'effectuent
  pas de recherches web et ne contrôlent pas les votes du jeu.
- Les sources externes sont ouvertes dans le navigateur système.
  Aucune géolocalisation, caméra ou permission d'accès aux fichiers.

**Guide :** [Connecter directement Android à MUE](../docs/mue-tailscale.md).

## Compiler en local

Node.js 22+, Java 17, Android SDK 35, Android build-tools 35, Gradle 8.10.2 :

~~~bash
cd frontend
npm ci
node --experimental-strip-types --test tests/*.test.mjs
ANDROID_BUILD=1 NEXT_PUBLIC_ANDROID_BUILD=1 NEXT_PUBLIC_API_URL= npm run build
npx playwright install chromium --only-shell
node --experimental-strip-types scripts/check-invitation.ts
cd ..
mkdir -p android/app/src/main/assets
cp -a frontend/out/. android/app/src/main/assets/
cd android
gradle --no-daemon :app:assembleDebug
cd ..
python3 android/scripts/verify_apk_assets.py android/app/build/outputs/apk/debug/app-debug.apk
~~~

Le fichier produit est `android/app/build/outputs/apk/debug/app-debug.apk`.

## Confidentialité et limites

L'URL Tailscale est sauvée dans localStorage. La clé est stockée dans le
state React de la session courante et n'est pas sérialisée. Le moteur importe le registre existant depuis le stockage local lors de la première ouverture. Les actions confirmées et le carnet de voix sont conservés dans IndexedDB, dans le stockage privé de la WebView. Le verdict s’affiche après confirmation de l’écriture. Le [test sur Galaxy](../docs/mue-tailscale.md#essai-matériel-du-25-novembre-2026) couvre un arrêt forcé à cet instant. Ne pas exposer le routeur avec Tailscale Funnel ni partager
la clé MUE publiquement. Un appareil compromis peut compromettre une clé
saisie dans l'application ; prévoir sa rotation si nécessaire.

La V0.3 embarque *Ce dont les arbres se souviennent*, ses quatre illustrations, son indicatif sonore et une notice de terrain de l’ONF. Le jeu reprend directement une séance déjà ouverte. Pour revoir le seuil en cours de partie, ouvrir le carnet d’exploration. [Chapitre et parcours](../docs/les-siecles-effaces.md)
