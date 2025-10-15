# Serveur MCP E-commerce

Ce projet est un serveur MCP (Model Context Protocol) personnalisé pour la gestion d'e-commerce, incluant des outils pour gérer les catégories, items et produits. Il est maintenant intégré à ton API réelle (`http://localhost:3001/api`).

## Structure du Projet

- `index.js` : Point d'entrée du serveur, importe et enregistre les outils.
- `tools/` : Dossier contenant les outils séparés par fonctionnalité.
  - `categoryTools.js` : Outils pour la gestion des catégories (CRUD via API).
  - `itemTools.js` : Outils pour la gestion des items (CRUD via API).
  - `productTools.js` : Outils pour la gestion des produits (CRUD via API avec relation catégorie).

## Fonctionnalités Actuelles

### Catégories
- **Outil `create_category`** : Créer une nouvelle catégorie via l'API.
- **Outil `get_all_categories`** : Obtenir la liste de toutes les catégories via l'API.
- **Outil `get_category_by_id`** : Obtenir une catégorie spécifique par son ID via l'API.
- **Outil `update_category`** : Mettre à jour une catégorie via l'API.
- **Outil `delete_category`** : Supprimer une catégorie par ID via l'API.

### Items
- **Outil `create_item`** : Créer un nouvel item via l'API.
- **Outil `get_all_items`** : Obtenir la liste de tous les items via l'API.
- **Outil `get_item_by_id`** : Obtenir un item spécifique par son ID via l'API.
- **Outil `update_item`** : Mettre à jour un item via l'API.
- **Outil `delete_item`** : Supprimer un item par ID via l'API.

### Produits
- **Outil `create_product`** : Créer un nouveau produit via l'API (avec name, price, stock, categoryId).
- **Outil `get_all_products`** : Obtenir la liste de tous les produits via l'API.
- **Outil `get_product_by_id`** : Obtenir un produit spécifique par son ID via l'API.
- **Outil `update_product`** : Mettre à jour un produit via l'API.
- **Outil `delete_product`** : Supprimer un produit par ID via l'API.
- **Outil `get_products_by_category`** : Obtenir tous les produits d'une catégorie spécifique via l'API.

Les outils utilisent maintenant des requêtes HTTP vers ton API réelle au lieu du stockage en mémoire.

## Comment Personnaliser

1. **Ajouter des outils supplémentaires** :
   - Crée un nouveau fichier dans `tools/` (ex. : `userTools.js`).
   - Exporte une fonction `registerXxxTools(server)` et importe-la dans `index.js`.

2. **Exemple d'ajout d'outil** :
   ```javascript
   // Dans tools/monOutil.js
   export function registerMonOutil(server) {
     server.tool("nom_outil", "Description", { param: z.string() }, async ({ param }) => {
       // Logique avec makeAPIRequest si besoin
       return { content: [{ type: "text", text: "Résultat" }] };
     });
   }

   // Dans index.js
   import { registerMonOutil } from "./tools/monOutil.js";
   registerMonOutil(server);
   ```

3. **Changer l'URL de l'API** :
   - Modifie `API_BASE_URL` dans chaque fichier de `tools/` si ton API change.

## Démarrage

- Assure-toi que ton API (`http://localhost:3001/api`) est démarrée.
- Installe les dépendances : `npm install`
- Lance le serveur MCP : `npm start`

Le serveur s'exécute via stdio, prêt pour intégration avec des clients MCP.
