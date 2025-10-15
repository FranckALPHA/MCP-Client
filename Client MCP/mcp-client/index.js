#!/usr/bin/env node

/**
 * Point d'entrée principal de l'application MCP Client
 * Importe et exécute la fonction main depuis main.js
 */

import { main } from "./main.js";

// Exécuter l'application
main().catch((error) => {
  console.error("Erreur fatale:", error);
  process.exit(1);
});