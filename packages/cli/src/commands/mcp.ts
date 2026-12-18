import { Command } from "commander";
import * as p from "@clack/prompts";
import color from "picocolors";
import fs from "fs-extra";
import path from "path";
import os from "os";

export const mcpCommand = new Command("mcp")
  .description("Manage and configure the GravCN MCP Server");

mcpCommand
  .command("init")
  .description("Initialize MCP configuration for Claude Code, Cursor, or VS Code")
  .option("-c, --client <client>", "The MCP client to configure (claude, cursor, vscode)")
  .action(async (options) => {
    p.intro(color.bgCyan(color.black(" gravcn mcp init ")));

    let client = options.client;
    if (!client) {
      client = await p.select({
        message: "Which MCP client would you like to configure?",
        options: [
          { value: "cursor", label: "Cursor" },
          { value: "claude", label: "Claude Code" },
          { value: "vscode", label: "VS Code (GitHub Copilot)" },
        ],
      });

      if (p.isCancel(client)) {
        p.cancel("Operation cancelled.");
        process.exit(0);
      }
    }

    const mcpConfig = {
      command: "npx",
      args: ["@gravcn/ui@latest", "mcp"],
    };

    try {
      if (client === "cursor") {
        const cursorDir = path.join(process.cwd(), ".cursor");
        const cursorMcpFile = path.join(cursorDir, "mcp.json");
        await fs.ensureDir(cursorDir);
        
        let config = { mcpServers: {} };
        if (await fs.pathExists(cursorMcpFile)) {
          config = await fs.readJson(cursorMcpFile);
        }
        
        config.mcpServers = {
          ...config.mcpServers,
          gravcn: mcpConfig
        };
        
        await fs.writeJson(cursorMcpFile, config, { spaces: 2 });
        p.note("Added GravCN to .cursor/mcp.json", "Success");
      } 
      else if (client === "claude") {
        const claudeMcpFile = path.join(process.cwd(), ".mcp.json");
        
        let config = { mcpServers: {} };
        if (await fs.pathExists(claudeMcpFile)) {
          config = await fs.readJson(claudeMcpFile);
        }
        
        config.mcpServers = {
          ...config.mcpServers,
          gravcn: mcpConfig
        };
        
        await fs.writeJson(claudeMcpFile, config, { spaces: 2 });
        p.note("Added GravCN to .mcp.json", "Success");
      }
      else if (client === "vscode") {
        const vscodeDir = path.join(process.cwd(), ".vscode");
        const vscodeMcpFile = path.join(vscodeDir, "mcp.json");
        await fs.ensureDir(vscodeDir);
        
        let config = { servers: {} };
        if (await fs.pathExists(vscodeMcpFile)) {
          config = await fs.readJson(vscodeMcpFile);
        }
        
        config.servers = {
          ...config.servers,
          gravcn: mcpConfig
        };
        
        await fs.writeJson(vscodeMcpFile, config, { spaces: 2 });
        p.note("Added GravCN to .vscode/mcp.json", "Success");
      } else {
        p.cancel(`Unsupported client: ${client}`);
        process.exit(1);
      }

      p.outro(color.green(`Successfully configured MCP for ${client}!`));
    } catch (error: any) {
      p.cancel(`Failed to configure MCP: ${error.message}`);
      process.exit(1);
    }
  });

mcpCommand
  .command("start", { isDefault: true })
  .description("Start the MCP server (internal use by IDEs)")
  .action(async () => {
    // Import the SDK dynamically to avoid loading it on every CLI command
    const { Server } = await import("@modelcontextprotocol/sdk/server/index.js");
    const { StdioServerTransport } = await import("@modelcontextprotocol/sdk/server/stdio.js");
    const { CallToolRequestSchema, ListToolsRequestSchema } = await import("@modelcontextprotocol/sdk/types.js");

    const REGISTRY_URL = process.env.REGISTRY_URL || "http://localhost:3000/registry";

    const server = new Server(
      {
        name: "gravcn-mcp-server",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: "list_components",
            description: "List all available UI components in the GravCN registry",
            inputSchema: {
              type: "object",
              properties: {},
            },
          },
          {
            name: "get_component_code",
            description: "Fetch the source code for a specific GravCN component",
            inputSchema: {
              type: "object",
              properties: {
                componentName: {
                  type: "string",
                  description: "The name of the component (e.g., 'button', 'multi-select')",
                },
              },
              required: ["componentName"],
            },
          },
          {
            name: "get_installation_command",
            description: "Get the CLI command required to install a specific component",
            inputSchema: {
              type: "object",
              properties: {
                componentName: {
                  type: "string",
                  description: "The name of the component",
                },
              },
              required: ["componentName"],
            },
          },
        ],
      };
    });

    server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      if (name === "list_components") {
        try {
          const res = await fetch(`${REGISTRY_URL}/index.json`);
          if (!res.ok) throw new Error("Failed to fetch registry index");
          const data = await res.json();
          
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(data, null, 2),
              },
            ],
          };
        } catch (error: any) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text: `Failed to list components from ${REGISTRY_URL}: ${error.message}`,
              },
            ],
          };
        }
      }

      if (name === "get_component_code") {
        const { componentName } = args as { componentName: string };
        try {
          const res = await fetch(`${REGISTRY_URL}/${componentName}.json`);
          if (!res.ok) throw new Error(`Component '${componentName}' not found`);
          const data = await res.json();
          
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(data.files, null, 2), // Return the files payload containing the source code
              },
            ],
          };
        } catch (error: any) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text: `Failed to fetch component code: ${error.message}`,
              },
            ],
          };
        }
      }

      if (name === "get_installation_command") {
        const { componentName } = args as { componentName: string };
        return {
          content: [
            {
              type: "text",
              text: `npx @gravcn/ui@latest add ${componentName}`,
            },
          ],
        };
      }

      throw new Error(`Tool not found: ${name}`);
    });

    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("GravCN MCP Server is running over stdio");
  });
