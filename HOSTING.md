# Renfort Studio — hébergement et déploiement

## Choix retenu

Cloudflare Pages Free, connecté directement au dépôt GitHub. Aucun serveur à administrer, aucun jeton API à conserver dans GitHub, aucun abonnement payant nécessaire pour démarrer.

Le dépôt contient un script reproductible de production :
- Commande de build : `npm run build`
- Répertoire publié : `dist`
- Branche de production : `main`
- URL de production attendue : `https://renfort-teams-studio.pages.dev/`
- Marqueur de version injecté dans chaque page : `CF_PAGES_COMMIT_SHA` → `<meta name="build-sha">`

Le script copie la page principale et les cinq démonstrations :
- `/demo-menuiserie/`
- `/demo-peinture/`
- `/demo-charpente/`
- `/demo-sillage/`
- `/demo-renfort-sav/`

Il met à jour l'URL canonique vers le domaine de production et inscrit le SHA exact du commit publié.

## Première connexion — action de compte indispensable

Cloudflare doit être connecté une seule fois au compte GitHub propriétaire du dépôt. Cette autorisation doit être faite par le titulaire du compte ; aucun mot de passe ni jeton ne doit être transmis dans une conversation.

1. Ouvrir https://dash.cloudflare.com/
2. Se connecter ou créer un compte Cloudflare Free. Ne sélectionner aucun plan payant.
3. Ouvrir **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
4. Autoriser l'application **Cloudflare Workers and Pages** sur GitHub, avec accès limité au dépôt `orshypro/renfort-studio-site`.
5. Sélectionner le dépôt `orshypro/renfort-studio-site`.
6. Paramètres de déploiement :
   - Project name : `renfort-teams-studio`
   - Production branch : `main`
   - Framework preset : `None`
   - Root directory : laisser vide (racine du dépôt)
   - Build command : `npm run build`
   - Build output directory : `dist`
7. Lancer **Save and Deploy**.

Si le nom `renfort-teams-studio` est déjà pris, choisir un nom unique puis définir la variable de build `RENFORT_PUBLIC_URL` avec l'URL exacte `https://NOM-CHOISI.pages.dev` dans **Settings → Variables and Secrets**. Ne pas acheter de domaine pour ce premier déploiement.

## Après la première publication

1. Vérifier que la page principale et les cinq URL de démonstration listées ci-dessus répondent en HTTPS.
2. Le workflow GitHub **Browser QA — Cloudflare production** se déclenche automatiquement à chaque push sur `main`. Il attend que Cloudflare serve le SHA exact du commit avant d'ouvrir Chrome.
3. Vérifier le résultat du workflow, le rapport, les captures pleine page et les traces. Une recette en échec bloque la promotion.
4. Cloudflare Pages est l'hébergement de production technique validé après contrôle HTTP, SHA exact et recette Playwright. Le workflow historique GitHub Pages (`.github/workflows/deploy.yml`) a été passé en déclenchement manuel uniquement après cette validation ; la branche et l'ancienne URL peuvent encore exister comme prévisualisation/rollback non indexé, mais ne sont plus mises à jour automatiquement et ne doivent jamais servir de production commerciale.

## Livraison des sites clients

- Un projet Pages distinct par client au démarrage ; ne pas mutualiser leurs données ni leurs accès.
- Le domaine personnalisé appartient au client et reste enregistré à son nom.
- Faire valider les textes, images, coordonnées et mentions légales par le client.
- Tester une prévisualisation avant de connecter le domaine de production.
- Remettre au client ses accès et expliquer comment récupérer le site.
- Documenter le propriétaire du compte, le domaine, l'hébergement, les renouvellements et les coûts récurrents vérifiés.
- Ne pas promettre un hébergement « à vie » ou illimité. Le plan Free actuel limite Pages à 100 projets par compte, 500 builds mensuels, 20 000 fichiers par projet et 25 MiB par fichier. Réévaluer l'architecture avant d'atteindre ces limites.
- Aucun hébergement client payant, domaine ou abonnement ne doit être acheté sans accord explicite du client et du propriétaire du projet.

## Références officielles

- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/platform/limits/
