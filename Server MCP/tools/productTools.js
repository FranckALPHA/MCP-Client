import { z } from "zod";

/**
 * Fonction utilitaire pour les requêtes API.
 * @param {string} endpoint - Endpoint relatif (ex. /products).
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
 * Fonction pour enregistrer les outils de produits.
 * @param {Object} server - Instance du serveur MCP.
 */
export function registerProductTools(server) {
  server.tool(
    "create_product",
    "Créer un nouveau produit via l'API",
    {
      name: z.string().describe("Nom du produit"),
      description: z.string().optional().describe("Description du produit"),
      price: z.number().describe("Prix du produit"),
      stock: z.number().describe("Quantité en stock"),
      categoryId: z.number().describe("ID de la catégorie"),
    },
    async ({ name, description, price, stock, categoryId }) => {
      const data = await makeAPIRequest("/products", {
        method: "POST",
        body: JSON.stringify({ name, description, price, stock, categoryId }),
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Produit créé : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de créer le produit",
          },
        ],
      };
    },
  );

  server.tool(
    "get_all_products",
    "Obtenir la liste de tous les produits via l'API",
    {},
    async () => {
      const data = await makeAPIRequest("/products");

      return {
        content: [
          {
            type: "text",
            text: data ? `Liste des produits :\n${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de récupérer les produits",
          },
        ],
      };
    },
  );

  server.tool(
    "get_product_by_id",
    "Obtenir un produit par son ID via l'API",
    {
      id: z.number().describe("ID du produit"),
    },
    async ({ id }) => {
      const data = await makeAPIRequest(`/products/${id}`);

      return {
        content: [
          {
            type: "text",
            text: data ? `Produit trouvé : ${JSON.stringify(data, null, 2)}` : "Erreur : Produit non trouvé",
          },
        ],
      };
    },
  );

  server.tool(
    "update_product",
    "Mettre à jour un produit par ID via l'API",
    {
      id: z.number().describe("ID du produit"),
      name: z.string().optional().describe("Nouveau nom"),
      description: z.string().optional().describe("Nouvelle description"),
      price: z.number().optional().describe("Nouveau prix"),
      stock: z.number().optional().describe("Nouvelle quantité en stock"),
      categoryId: z.number().optional().describe("Nouvel ID de catégorie"),
    },
    async ({ id, name, description, price, stock, categoryId }) => {
      const data = await makeAPIRequest(`/products/${id}`, {
        method: "PUT",
        body: JSON.stringify({ name, description, price, stock, categoryId }),
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Produit mis à jour : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de mettre à jour le produit",
          },
        ],
      };
    },
  );

  server.tool(
    "delete_product",
    "Supprimer un produit par ID via l'API",
    {
      id: z.number().describe("ID du produit"),
    },
    async ({ id }) => {
      const data = await makeAPIRequest(`/products/${id}`, {
        method: "DELETE",
      });

      return {
        content: [
          {
            type: "text",
            text: data ? `Produit supprimé : ${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de supprimer le produit",
          },
        ],
      };
    },
  );

  server.tool(
    "get_products_by_category",
    "Obtenir tous les produits d'une catégorie spécifique via l'API",
    {
      categoryId: z.number().describe("ID de la catégorie"),
    },
    async ({ categoryId }) => {
      const data = await makeAPIRequest(`/categories/${categoryId}/products`);

      return {
        content: [
          {
            type: "text",
            text: data ? `Produits de la catégorie ${categoryId} :\n${JSON.stringify(data, null, 2)}` : "Erreur : Impossible de récupérer les produits de cette catégorie",
          },
        ],
      };
    },
  );
}
