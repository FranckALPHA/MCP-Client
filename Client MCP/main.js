import { MCPClient } from "./mcp-client.js";

/**
 * Fonction principale d'exécution
 * Point d'entrée de l'application MCP Client
 */
async function main() {
  // Vérifier les arguments de ligne de commande
  if (process.argv.length < 3) {
    console.log("Usage: node index.js <path_to_server_script>");
    return;
  }

  const serverScriptPath = process.argv[2];
  const mcpClient = new MCPClient();

  try {
    // Connecter au serveur MCP
    await mcpClient.connectToServer(serverScriptPath);

    // Démarrer la boucle de chat
    await mcpClient.chatLoop();
  } catch (error) {
    console.error("Erreur lors de l'exécution:", error);
    process.exit(1);
  } finally {
    // Nettoyer les connexions
    try {
      await mcpClient.cleanup();
    } catch (cleanupError) {
      console.error("Erreur lors du nettoyage:", cleanupError);
    }
    process.exit(0);
  }
}

// Exécuter la fonction main si le fichier est appelé directement
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { main };
