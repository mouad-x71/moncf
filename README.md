# M’ONCF — Assistant voyage 2030

Projet universitaire indépendant. Le logo appartient à l’ONCF. Les trajets, tarifs, heures et alertes sont des simulations pédagogiques. Aucune connexion aux systèmes de réservation ou au trafic de l’ONCF. Pour un voyage réel, utiliser https://www.oncf-voyages.ma/ et vérifier le trafic en gare ou au 2255.

## GitHub Pages

1. Décompresser le ZIP et placer index.html et sw.js à la racine de la branche main. Le README est facultatif.
2. Dans Settings → Pages → Deploy from a branch, choisir main puis / (root) et Save.
3. Ouvrir le site HTTPS, et attendre la première mise en cache. Les éléments graphiques principaux et le moteur de dialogue sont déjà intégrés à la page.
4. Cliquer sur le statut réseau en bas pour vérifier le fonctionnement hors ligne.

## Parcours de présentation

- Écrire « ch7al mn sla l casa ghda » puis « والرجوع؟ ». Enregistrer un trajet simulé et le retrouver dans Mes voyages.
- Choisir Tester une alerte. Attendre 8 secondes sur la page. Les essais suivants simulent un changement d’heure puis un incident.
- Demander « How do I reach the stadium in Tangier? » puis ouvrir l’itinéraire. Les villes et accès sont indicatifs pour 2030.
- Tester « خلصت وما وصلنيش البيي » et « Quiero cambiar mi billete ». Vérifier les liens vers les canaux officiels.
- Donner un avis et ouvrir À propos du projet pour comparer les objectifs avec les compteurs locaux de la session.

## Fonctionnement et confidentialité

Le moteur local détecte la langue et les villes, applique des règles et compare des groupes de caractères à des questions connues. Il conserve le trajet courant pendant la discussion. Il peut se tromper. Ce prototype n’utilise pas de modèle génératif distant. Les tests de reconnaissance ne mesurent ni la satisfaction réelle ni la capacité sous charge.

Les trajets restent dans localStorage et les fichiers importés dans IndexedDB sur cet appareil. Ne pas importer de billet personnel sur un poste partagé. Pour la soutenance, utiliser un fichier fictif. Les données disparaissent si le stockage du site est vidé. Ne jamais publier de billet dans le dépôt. La dictée facultative dépend du navigateur et peut utiliser son service vocal en ligne. Le logo ONCF de la présentation fournie est intégré dans la page.

## Références

- https://commons.wikimedia.org/wiki/File:Logo-oncf.png
- https://www.oncf-voyages.ma/media/static/fr/images/Conditions-Generales-de-Vente-1.pdf
- https://www.oncf2255.ma/
- https://inside.fifa.com/tournament-organisation/news/world-cup-2030-venue-selection-visits-morocco-portugal-spain
- https://docs.github.com/en/pages/quickstart

