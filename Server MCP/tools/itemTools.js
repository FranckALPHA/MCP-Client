import { z } from "zod";

/**
 * Fonction utilitaire pour les requêtes API.
 * @param {string} endpoint - Endpoint relatif (ex. /items).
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
 * Fonction pour enregistrer les outils d'items.
 * @param {Object} server - Instance du serveur MCP.
 */
export function registerItemTools(server) {
  server.tool(
    "create_item",
    "Créer un nouvel item via l'API",
    {
      name: z.string().describe("Nom de l'item"),
    },
    async ({ name }) => {
      const data = await makeAPIRequest("/items", {
        method: "POST",
        body: JSON.stringify({ name }),
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Item créé : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de créer l'item",
          },
        ],
      };
    },
  );

  server.tool(
    "get_all_items",
    "Obtenir la liste de tous les items via l'API",
    {},
    async () => {
      const data = await makeAPIRequest("/items");

      return {
        content: [
          {
            type: "text",
            text: data ? `Liste des items :\n${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de récupérer les items",
          },
        ],
      };
    },
  );

  server.tool(
    "get_item_by_id",
    "Obtenir un item par son ID via l'API",
    {
      id: z.number().describe("ID de l'item"),
    },
    async ({ id }) => {
      const data = await makeAPIRequest(`/items/${id}`);

      return {
        content: [
          {
            type: "text",
            text: data ? `Item trouvé : ${JSON.stringify(data, null, 2)}` : "Erreur : Item non trouvé",
          },
        ],
      };
    },
  );

  server.tool(
    "update_item",
    "Mettre à jour un item par ID via l'API",
    {
      id: z.number().describe("ID de l'item"),
      name: z.string().optional().describe("Nouveau nom"),
    },
    async ({ id, name }) => {
      const data = await makeAPIRequest(`/items/${id}`, {
        method: "PUT",
        body: JSON.stringify({ name }),
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Item mis à jour : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de mettre à jour l'item",
          },
        ],
      };
    },
  );

  server.tool(
    "delete_item",
    "Supprimer un item par ID via l'API",
    {
      id: z.number().describe("ID de l'item"),
    },
    async ({ id }) => {
      const data = await makeAPIRequest(`/items/${id}`, {
        method: "DELETE",
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Item supprimé : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de supprimer l'item",
          },
        ],
      };
    },
  );
}
