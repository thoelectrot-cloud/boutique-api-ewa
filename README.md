# API Boutique

API REST d'une boutique en ligne, réalisée avec Node.js, Express, Prisma 7 et PostgreSQL.

## Installation

Il faut Node.js 22.12 ou plus récent (ou 24) et PostgreSQL.

1. Installer les dépendances :
   ```
   npm install
   ```
2. Copier `.env.example`, renommer la copie en `.env`, puis y mettre son mot de passe PostgreSQL.
3. Créer la base et les tables, puis générer le client Prisma :
   ```
   npx prisma migrate dev
   npx prisma generate
   ```
4. Démarrer le serveur :
   ```
   node server.js
   ```

L'API répond sur http://localhost:3000.

## Répartition

| # | Ressource | Propriétaire | Endpoints |
|---|---|---|---|
| 1 | categorie | Taha | GET, POST, GET:id, PATCH, DELETE `/categories` |
| 2 | produit | Taha | GET, POST, GET:id, PATCH, DELETE `/produits` |
| 3 | client | Taha | GET, POST, GET:id, PATCH, DELETE `/clients` |
| 4 | commande | Taha | GET, POST, GET:id, PATCH, DELETE `/commandes` |
| 5 | ligne_commande | Taha | GET, POST, GET:id, PATCH, DELETE `/lignes-commande` |
| 6 | avis | Taha | GET, POST, GET:id, PATCH, DELETE `/avis` |

## Endpoints

Chaque ressource suit le même modèle :

| Méthode | Adresse | Action | Succès | Erreurs |
|---|---|---|---|---|
| GET | `/ressources` | Lire la liste | 200 | |
| POST | `/ressources` | Créer | 201 | 400 |
| GET | `/ressources/:id` | Lire un élément | 200 | 400, 404 |
| PATCH | `/ressources/:id` | Modifier | 200 | 400, 404 |
| DELETE | `/ressources/:id` | Supprimer | 200 | 400, 404 |

### Filtrage, tri et pagination

`GET /produits` accepte `categorieId`, `recherche`, `tri` (id, nom, prix, stock), `ordre` (asc, desc), `page` et `limite`.

Exemple : `/produits?categorieId=1&tri=prix&ordre=desc&page=1&limite=10`

## Relations

- Une catégorie a plusieurs produits.
- Un client a plusieurs commandes et plusieurs avis.
- Un produit a plusieurs avis.
- Commandes et produits : plusieurs-à-plusieurs, avec la table de jonction `LigneCommande`.

## Tests

Le fichier `tests.http` s'utilise avec l'extension « REST Client » de VS Code. Les requêtes sont à lancer dans l'ordre.
