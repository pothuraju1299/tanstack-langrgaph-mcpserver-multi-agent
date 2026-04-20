import { z } from "zod";
import { runForexAgent } from "../../agent.js";

/**
 * Schema for validating agent tool arguments
 */
const argsSchema = z.object({
  message: z.string().min(1).describe("The user's message or query to process with the forex agent"),
});

/**
 * MCP Tool for running the forex agent
 */
export const runAgentTool = {
  name: "run_agent",
  description: "Run the forex agent to process user queries about exchange rates. The agent can fetch current or historical forex rates and provide helpful responses.",
  inputSchema: {
    type: "object",
    properties: {
      message: {
        type: "string",
        description: "The user's message or query to process with the forex agent"
      },
    },
    required: ["message"],
  },
  /**
   * Handler for the run_agent tool
   * @param args - The tool arguments
   * @returns The tool response
   */
  handler: async (args: any) => {
    const parsed = argsSchema.safeParse(args);
    if (!parsed.success) {
      return {
        content: [
          {
            type: "text",
            text: `Invalid arguments: ${parsed.error.message}`,
          },
        ],
        isError: true,
      };
    }

    console.log(`[AGENT_TOOL] Processing message: "${parsed.data.message}"`);
    try {
      const reply = await runForexAgent(parsed.data.message);
      console.log(`[AGENT_TOOL] Agent response: "${reply}"`);

      return {
        content: [
          {
            type: "text",
            text: reply,
          },
        ],
      };
    } catch (error) {
      console.error(`[AGENT_TOOL] Error running agent:`, error);
      return {
        content: [
          {
            type: "text",
            text: error instanceof Error ? error.message : "Unexpected error",
          },
        ],
        isError: true,
      };
    }
  },
};
