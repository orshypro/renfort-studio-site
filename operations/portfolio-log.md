# Journal opérationnel — Renfort Studio / Renfort SAV

## 12 décembre 2026 — 15:57 Europe/Paris

### Renfort Studio — qualité et publication
- Objectif : confirmer l'état du dernier site publié avant toute prospection.
- Action : contrôle GitHub Actions pour le commit `6d3f59ab59e62e45ccaff6929b066cc965b45b39`.
- Preuve : Static build validation #41 (`48618246870`) completed/success ; Browser QA Cloudflare #36 (`48618246982`) completed/success. Le job browser-tests a passé checkout du SHA exact, attente de déploiement du SHA exact, test navigateur public et sauvegarde des rapports/captures/traces.
- Statut : QA CI du SHA vérifiée. Le transfert de compte/domaine, la reconstruction indépendante et le rollback restent non testés.
- Prochaine étape : test de reconstruction/rollback en environnement isolé ; aucune publication supplémentaire sans changement nécessaire et nouvelle recette.

### Renfort SAV — démonstrateur et contrôle déterministe
- Objectif : rendre le cas fictif contrôlable de façon répétable sans données client.
- Action : création de `research/check-synthetic-cases.mjs` sur la branche `research/interview-validation-matrix`, puis correction de la date de scénario pour aligner DEMO-005 (« dû aujourd'hui ») sur le 11/12/2026.
- Preuve : commit `c4a0d1a1c13b572dc1b126bce190b1337e154bc1`; blob `c96e647c8fc77a549829ea34f5eb5721bbaa2c08`; fichier relu via GitHub. Test local Node.js v22.16.0 : PASS — trois alertes attendues (DEMO-002, DEMO-004, DEMO-005), deux dossiers sans alerte, échéance du jour non considérée en retard, données sources non modifiées.
- Essai échoué puis corrigé : la première date de scénario (12/12) classait à tort DEMO-005 du 11/12 comme en retard. Le test a détecté l'écart ; date corrigée au 11/12 et test relancé avec succès.
- Limite : comparaison de branche vers main refusée par GitHub (« No common ancestor »). Le test reste isolé, non intégré à main, non exécuté en CI et non publié.
- Statut : test local vérifié ; aucune capacité de service SAV réel, aucun entretien et aucune volonté de payer démontrés.
- Prochaine étape : conserver le gel du développement métier et obtenir l'approbation du porteur pour un lot d'entretiens ; seuil de poursuite : même friction non couverte confirmée par 2 entreprises sur 3 et un décideur demandant un pilote payant.

### Socle commun — ventes, messages, concurrence et conformité
- Gmail : quatre fils sortants vérifiés après le 9/12 (Espace Carton, Decosim, SARL Tastet Pierre, Clin d’Œil Multiservices), chacun avec un seul message sortant dans les résultats ; aucune réponse humaine dans ces fils au moment de la vérification. La recherche entrante du 12/12 a été limitée par HTTP 429 ; aucune conclusion n'est tirée de cette requête. Aucun message envoyé pendant ce passage.
- Campagne Studio du 3/12 : dossier existant documente 100 entreprises contactées, 8 rejets durs confirmés, réponses automatiques/fermeture et aucune demande de devis, rendez-vous ou intention d'achat confirmée dans le dernier audit consigné. Pas de nouvelle campagne massive.
- Prospects : les pistes restent à qualifier individuellement ; contrôler site officiel, opposition, activité et canal professionnel avant proposition. Ne jamais contacter les entités opposées, fermées ou en rejet dur.
- Offres : Studio 490 / 790 / 1 190 € indicatifs non validés par acheteur ; périmètre, retouches, délais, support, droits médias, mentions, domaine et coûts récurrents à cadrer. SAV : aucun prix validé ; hypothèse de renfort administratif non validée ; ne pas vendre un logiciel SAV générique déjà couvert par les solutions du marché.
- Outils/coûts : GitHub, Cloudflare Pages Free, Gmail, Notion. TinyFish non utilisé ; aucune recharge Lovable, dépense, achat ou abonnement.
- Pré-lancement : immatriculation, identité réelle de l'éditeur, mentions, droits, support, sécurité et transfert client non finalisés. Pas de prestation rémunérée, facture ou encaissement avant validation des conditions convenues.
- Résultat commercial : zéro client payant, zéro rendez-vous confirmé, zéro intention d'achat démontrée.

### Journal central Notion — blocage
- Tentative d'ajout de cette clôture au tableau central Notion le 12/12/2026 à 15:57 : refus explicite `entitlement_required`, quota gratuit de blocs épuisé ; aucun contenu créé, aucun effet secondaire. Ne pas réessayer automatiquement ni souscrire.
- Copie de continuité conservée ici, en attendant le rétablissement du journal Notion.
