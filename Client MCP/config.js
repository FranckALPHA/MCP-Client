import dotenv from "dotenv";

// Charger les variables d'environnement
dotenv.config();

// Configuration de l'API Gemini
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set");
}

// Modèle Gemini par défaut
const GEMINI_MODEL = "gemini-2.0-flash";

// Configuration MCP
const MCP_CONFIG = {
  name: "mcp-client-cli",
  version: "1.0.0"
};

export { GEMINI_API_KEY, GEMINI_MODEL, MCP_CONFIG };
