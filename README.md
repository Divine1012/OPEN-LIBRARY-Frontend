# Open Library – Frontend

Interface web permettant de rechercher, consulter et explorer les livres de la bibliothèque Open Library via leur API officielle.

## Objectif du projet
Développer une interface frontend moderne, responsive et accessible pour consulter les données de Open Library, avec enrichissement via Wikipédia.


## Technologies utilisées

- React (Vite)
- React Router
- Tailwind CSS
- Open Library API
- Wikipédia REST API
- Vitest
- Testing Library

## Fonctionnalités

- Recherche rapide de livres (titre, auteur)
- Recherche avancée (page dédiée avec filtres)
- Affichage des modifications récentes (RecentChanges)
- Page de détails d’un livre :
  - couverture
  - titre
  - description
  - données Open Library
  - résumé Wikipédia
  - lien vers Wikipédia
- Interface responsive
- Tests unitaires sur les fonctionnalités principales



## Installation

open-library-frontend


2. Installer les dépendances :

npm install

# Lancement du projet
npm run dev


Puis ouvrir dans le navigateur :

http://localhost:5173

# Lancer les tests
npx vitest
/
npm run test

# APIs utilisées
Open Library API
https://openlibrary.org/developers/api

Wikipédia REST API
https://en.wikipedia.org/api/rest_v1/

# Auteurs: Divine Larissa Ondoua 

Projet réalisé dans le cadre d’un exercice académique (Frontend uniquement).