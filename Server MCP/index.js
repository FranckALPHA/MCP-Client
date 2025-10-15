import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerCategoryTools } from "./tools/categoryTools.js";
import { registerItemTools } from "./tools/itemTools.js";
import { registerProductTools } from "./tools/productTools.js";

// Crée une instance de serveur MCP personnalisable pour e-commerce
const server = new McpServer({
  name: "ecommerce-server",  // Personnalisé pour e-commerce
  version: "1.0.0",
});

// Enregistrer les outils avec la nouvelle API (utilise setRequestHandler si nécessaire)
registerCategoryTools(server);
registerItemTools(server);
registerProductTools(server);

/**
 * Fonction principale pour démarrer le serveur.
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Serveur MCP e-commerce démarré sur stdio");
}

main().catch((error) => {
  console.error("Erreur fatale :", error);
  process.exit(1);
});
