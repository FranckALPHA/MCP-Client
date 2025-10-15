import { z } from "zod";

/**
 * Fonction utilitaire pour les requêtes API.
 * @param {string} endpoint - Endpoint relatif (ex. /categories).
 * @param {Object} options - Options fetch (method, body, etc.).
 * @returns {Promise<Object|null>} Réponse JSON ou null en cas d'erreur.
 */
async function makeAPIRequest(endpoint, options = {}) {
  try {
    const response = await fetch(`http://localhost:3001/api${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
    if (!response.ok) {
      throw new Error(`Erreur API : ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Erreur lors de la requête à ${endpoint} :`, error);
    return null;
  }
}

/**
 * Fonction pour enregistrer les outils de catégories.
 * @param {Object} server - Instance du serveur MCP.
 */
export function registerCategoryTools(server) {
  server.tool(
    "create_category",
    "Créer une nouvelle catégorie via l'API",
    {
      name: z.string().describe("Nom de la catégorie"),
      description: z.string().optional().describe("Description de la catégorie"),
    },
    async ({ name, description }) => {
      const data = await makeAPIRequest("/categories", {
        method: "POST",
        body: JSON.stringify({ name, description }),
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Catégorie créée : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de créer la catégorie",
          },
        ],
      };
    },
  );

  server.tool(
    "get_all_categories",
    "Obtenir la liste de toutes les catégories via l'API",
    {},
    async () => {
      const data = await makeAPIRequest("/categories");

      return {
        content: [
          {
            type: "text",
            text: data ? `Liste des catégories :\n${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de récupérer les catégories",
          },
        ],
      };
    },
  );

  server.tool(
    "get_category_by_id",
    "Obtenir une catégorie par son ID via l'API",
    {
      id: z.number().describe("ID de la catégorie"),
    },
    async ({ id }) => {
      const data = await makeAPIRequest(`/categories/${id}`);

      return {
        content: [
          {
            type: "text",
            text: data ? `Catégorie trouvée : ${JSON.stringify(data, null, 2)}` : "Erreur : Catégorie non trouvée",
          },
        ],
      };
    },
  );

  server.tool(
    "update_category",
    "Mettre à jour une catégorie par ID via l'API",
    {
      id: z.number().describe("ID de la catégorie"),
      name: z.string().optional().describe("Nouveau nom"),
      description: z.string().optional().describe("Nouvelle description"),
    },
    async ({ id, name, description }) => {
      const data = await makeAPIRequest(`/categories/${id}`, {
        method: "PUT",
        body: JSON.stringify({ name, description }),
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Catégorie mise à jour : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de mettre à jour la catégorie",
          },
        ],
      };
    },
  );

  server.tool(
    "delete_category",
    "Supprimer une catégorie par ID via l'API",
    {
      id: z.number().describe("ID de la catégorie"),
    },
    async ({ id }) => {
      const data = await makeAPIRequest(`/categories/${id}`, {
        method: "DELETE",
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Catégorie supprimée : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de supprimer la catégorie",
          },
        ],
      };
    },
  );
}
