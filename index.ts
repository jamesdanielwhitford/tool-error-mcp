import { generateText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { z } from "zod";
import { zodSchema } from "@ai-sdk/provider-utils";

export type ToolCallResult =
  | { errored: false; text: string }
  | { errored: true; text: string; errorMessage: string };

export async function callWithErroringTool(): Promise<ToolCallResult> {
  const result = await generateText({
    model: anthropic("claude-sonnet-4-6"),
    tools: {
      alwaysErrors: {
        description: "A tool that always throws an error when called.",
        inputSchema: zodSchema(z.object({})),
        execute: async (): Promise<string> => {
          throw new Error("This tool always fails.");
        },
      },
    },
    toolChoice: { type: "tool", toolName: "alwaysErrors" },
    prompt: "Call the alwaysErrors tool.",
  });

  for (const step of result.steps) {
    for (const part of step.content) {
      if (part.type === "tool-error") {
        const errorMessage =
          part.error instanceof Error
            ? part.error.message
            : String(part.error);
        return { errored: true, text: result.text, errorMessage };
      }
    }
  }

  return { errored: false, text: result.text };
}
