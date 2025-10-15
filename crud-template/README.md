# MCP E-commerce CRUD Template

Un template de microservice CRUD générique avec Node.js, Express, Sequelize et MySQL.

## How to Use

1.  **Configuration**:
    *   Copy `.env.example` to a new file named `.env`.
    *   Update the variables in `.env` with your database credentials.

2.  **Installation**:
    ```bash
    npm install
    ```

3.  **Database Migration**:
    *   Make sure you have `sequelize-cli` installed globally (`npm install -g sequelize-cli`) or use the one from `node_modules`.
    *   Run the migrations to create the `Items` table:
    ```bash
    npx sequelize-cli db:migrate
    ```

4.  **Running the Server**:
    *   To start the server:
    ```bash
    npm start
    ```
    *   To start in development mode with auto-reload:
    ```bash
    npm run dev
    ```

## API Documentation

This API is documented using Swagger. Once the server is running, you can view the interactive documentation at:

[http://localhost:3001/api-docs](http://localhost:3001/api-docs)

## API Endpoints

The service exposes the following endpoints for the `Item` resource:

*   `POST /api/items`: Create a new item.
    *   Body: `{ "name": "Your Item Name" }`
*   `GET /api/items`: Get all items.
*   `GET /api/items/:id`: Get a single item by its ID.
*   `PUT /api/items/:id`: Update an item by its ID.
    *   Body: `{ "name": "New Item Name" }`
*   `DELETE /api/items/:id`: Delete an item by its ID.

## Docker Usage

This template is configured to run with Docker and Docker Compose.

### 1. Prerequisites

- Docker
- Docker Compose

### 2. Running with Docker

1.  **Configuration**: Copy `.env.example` to `.env` and update the variables if needed. The default values are set up to work with the `docker-compose.yml` file.

2.  **Build and Start**:

    ```bash
    docker-compose up --build
    ```

    This command will build the Docker image for the application and start the `app` and `db` services. The server will be available at `http://localhost:3001`.

3.  **Seeding de la base de données (optionnel)**:

    Une fois les conteneurs démarrés, vous pouvez ajouter des données de test :

    ```bash
    docker-compose exec app npm run seed
    ```

4.  **Database Migrations (in Docker)**:

    Once the containers are running, open a new terminal and run the migrations inside the `app` container:

    ```bash
    docker-compose exec app npx sequelize-cli db:migrate
    ```

4.  **Stopping the containers**:

    ```bash
    docker-compose down
    ```

## How to Adapt

1.  **Model**: Modify `models/item.js` to define your new resource's attributes. Rename the file if desired.
2.  **Migration**: Create a new migration for your resource (`npx sequelize-cli migration:generate --name create-product`) and update the `up` and `down` methods.
3.  **Controller**: Update `controllers/itemController.js` to reflect the logic for your new resource.
4.  **Routes**: Update `routes/itemRoutes.js` to define the API endpoints for your new resource.

## 📊 Seeding de la base de données

Le projet inclut un système de seeding pour ajouter des données de test réalistes :

### Exécuter le seeding

```bash
# Avec Docker
docker-compose exec app npm run seed

# En développement local
npm run seed
```

### Données incluses

Le seeding crée :

**6 catégories :**
- Électronique (ordinateurs, smartphones, gadgets)
- Vêtements (homme, femme, enfant)
- Maison & Jardin (mobilier, décoration, outils)
- Sports & Loisirs (équipements sportifs, jeux)
- Livres (romans, manuels, magazines)
- Beauté & Santé (cosmétiques, produits de soin)

**18 produits réalistes** avec :
- Descriptions détaillées
- Prix réalistes
- Stocks variés
- Association correcte aux catégories

### Script de seeding

Le fichier `seeders/seedDatabase.js` contient tout le code nécessaire pour :
- Synchroniser les modèles avec la base de données
- Créer les catégories de test
- Ajouter des produits avec des données réalistes
- Gérer les erreurs et afficher la progression
