import { GoogleGenerativeAI } from "@google/generative-ai";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import readline from "readline/promises";
import { GEMINI_API_KEY, GEMINI_MODEL, MCP_CONFIG } from "./config.js";

/**
 * Classe client MCP avec intégration Gemini AI
 * Gère la connexion aux serveurs MCP et les interactions avec l'IA Gemini
 */
class MCPClient {
  /**
   * Constructeur de la classe MCPClient
   * Initialise les connexions MCP et Gemini AI
   */
  constructor() {
    // Initialiser Gemini AI
    this.genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: GEMINI_MODEL });

    // Initialiser le client MCP
    this.mcp = new Client(MCP_CONFIG);
    this.transport = null;
    this.tools = [];
    this.conversationHistory = [];
  }

  /**
   * Connecte le client à un serveur MCP via stdio
   * @param {string} serverScriptPath - Chemin vers le script serveur (.js ou .py)
   */
  async connectToServer(serverScriptPath) {
    try {
      const isJs = serverScriptPath.endsWith(".js");
      const isPy = serverScriptPath.endsWith(".py");
      if (!isJs && !isPy) {
        throw new Error("Server script must be a .js or .py file");
      }

      const command = isPy
        ? process.platform === "win32"
          ? "python"
          : "python3"
        : process.execPath;

      this.transport = new StdioClientTransport({
        command,
        args: [serverScriptPath],
      });
      await this.mcp.connect(this.transport);

      const toolsResult = await this.mcp.listTools();
      this.tools = toolsResult.tools.map((tool) => {
        return {
          name: tool.name,
          description: tool.description,
          parameters: tool.inputSchema,
        };
      });
      console.log(
        "Connected to server with tools:",
        this.tools.map(({ name }) => name)
      );
    } catch (e) {
      console.log("Failed to connect to MCP server: ", e);
      throw e;
    }
  }

  /**
   * Convertit les outils MCP au format Gemini
   * @returns {Array} Outils formatés pour Gemini
   */
  convertToolsForGemini() {
    return this.tools.map((tool) => ({
      functionDeclarations: [
        {
          name: tool.name,
          description: tool.description,
          parameters: this.convertJsonSchemaToGeminiParams(tool.parameters),
        },
      ],
    }));
  }

  /**
   * Convertit un schéma JSON Schema vers le format de paramètres Gemini
   * @param {Object} jsonSchema - Schéma JSON Schema
   * @returns {Object} Paramètres au format Gemini
   */
  convertJsonSchemaToGeminiParams(jsonSchema) {
    if (!jsonSchema || typeof jsonSchema !== 'object') {
      return { type: "object", properties: {} };
    }

    const geminiParams = {
      type: "object",
      properties: {},
      required: jsonSchema.required || []
    };

    // Convertir les propriétés
    if (jsonSchema.properties) {
      for (const [key, propSchema] of Object.entries(jsonSchema.properties)) {
        geminiParams.properties[key] = this.convertPropertySchema(propSchema);
      }
    }

    return geminiParams;
  }

  /**
   * Convertit un schéma de propriété individuelle
   * @param {Object} propSchema - Schéma d'une propriété
   * @returns {Object} Propriété convertie pour Gemini
   */
  convertPropertySchema(propSchema) {
    const geminiProp = {
      type: this.mapJsonTypeToGeminiType(propSchema.type),
      description: propSchema.description || ""
    };

    // Ajouter les contraintes si elles existent
    if (propSchema.enum) {
      geminiProp.enum = propSchema.enum;
    }

    if (propSchema.minimum !== undefined) {
      geminiProp.minimum = propSchema.minimum;
    }

    if (propSchema.maximum !== undefined) {
      geminiProp.maximum = propSchema.maximum;
    }

    if (propSchema.minLength !== undefined) {
      geminiProp.minLength = propSchema.minLength;
    }

    if (propSchema.maxLength !== undefined) {
      geminiProp.maxLength = propSchema.maxLength;
    }

    return geminiProp;
  }

  /**
   * Mappe les types JSON Schema vers les types Gemini
   * @param {string} jsonType - Type JSON Schema
   * @returns {string} Type Gemini correspondant
   */
  mapJsonTypeToGeminiType(jsonType) {
    const typeMap = {
      'string': 'string',
      'number': 'number',
      'integer': 'number',
      'boolean': 'boolean',
      'array': 'array',
      'object': 'object'
    };

    return typeMap[jsonType] || 'string';
  }

  /**
   * Traite une requête utilisateur avec l'IA Gemini
   * @param {string} query - Requête de l'utilisateur
   * @returns {Promise<string>} Réponse générée
   */
  async processQuery(query) {
    try {
      // Ajouter le message utilisateur à l'historique
      this.conversationHistory.push({
        role: "user",
        parts: [{ text: query }],
      });

      // Créer le chat avec l'historique et les outils
      const chat = this.model.startChat({
        history: this.conversationHistory.slice(0, -1), // Exclure le dernier message
        tools: this.convertToolsForGemini(),
      });

      // Envoyer le message
      let result = await chat.sendMessage(query);
      let response = result.response;

      const finalText = [];

      // Gérer les appels de fonction
      while (response.functionCalls && response.functionCalls.length > 0) {
        const functionCall = response.functionCalls[0];
        const toolName = functionCall.name;
        const toolArgs = functionCall.args;

        finalText.push(
          `[Calling tool ${toolName} with args ${JSON.stringify(toolArgs)}]`
        );

        // Appeler l'outil MCP
        const toolResult = await this.mcp.callTool({
          name: toolName,
          arguments: toolArgs,
        });

        // Extraire le contenu du résultat
        const toolResponse =
          Array.isArray(toolResult.content) && toolResult.content.length > 0
            ? toolResult.content[0].text
            : JSON.stringify(toolResult.content);

        // Envoyer le résultat de la fonction à Gemini
        result = await chat.sendMessage([
          {
            functionResponse: {
              name: toolName,
              response: {
                content: toolResponse,
              },
            },
          },
        ]);
        response = result.response;
      }

      // Récupérer la réponse finale
      const text = response.text();
      finalText.push(text);

      // Mettre à jour l'historique
      this.conversationHistory.push({
        role: "model",
        parts: [{ text }],
      });

      return finalText.join("\n");
    } catch (error) {
      console.error("Error processing query:", error);
      return `Error: ${error.message}`;
    }
  }

  /**
   * Boucle de chat interactive
   * Permet à l'utilisateur d'interagir avec le système
   */
  async chatLoop() {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    try {
      console.log("\nMCP Client with Gemini Started!");
      console.log("Type your queries or 'quit' to exit.");

      while (true) {
        const message = await rl.question("\nQuery: ");
        if (message.toLowerCase() === "quit") {
          break;
        }
        const response = await this.processQuery(message);
        console.log("\n" + response);
      }
    } finally {
      rl.close();
    }
  }

  /**
   * Nettoie les connexions
   */
  async cleanup() {
    await this.mcp.close();
  }
}

export { MCPClient };
