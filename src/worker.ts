import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";

// Cloudflare Workers entry point.
// McpServer has no public list/call methods (a transport drives it), so the
// Worker dispatches tools/list and tools/call itself from this table.

interface WorkerTool {
  description: string;
  input: z.ZodTypeAny;
  run: (args: any) => Promise<string>;
}

const tools: Record<string, WorkerTool> = {
  search_papers: {
    description: "Search for research papers across multiple academic databases",
    input: z.object({
      query: z.string(),
      filters: z
        .object({
          yearFrom: z.number().optional(),
          yearTo: z.number().optional(),
          openAccessOnly: z.boolean().optional(),
          maxResults: z.number().optional(),
          sortBy: z.enum(["relevance", "date", "citations"]).optional(),
        })
        .passthrough()
        .optional(),
    }),
    run: async ({ query, filters }) => {
      const mod = await import("./tools/search-papers.js");
      const { papers } = await mod.searchPapers({ query, filters: filters || {} });
      return JSON.stringify({ papers });
    },
  },
  generate_summary: {
    description: "Generate AI-powered summary for a research paper",
    input: z.object({
      paperId: z.string(),
      summaryType: z.enum(["brief", "detailed", "methodology", "findings"]).optional(),
    }),
    run: async ({ paperId, summaryType }) => {
      const mod = await import("./tools/generate-summary.js");
      const { summary } = await mod.generateSummary({ paperId, summaryType });
      return summary;
    },
  },
};

const CORS = { "Access-Control-Allow-Origin": "*" };

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    // Handle CORS
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: {
          ...CORS,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    try {
      const body = (await request.json()) as {
        method?: string;
        params?: { name?: string; arguments?: unknown };
      };

      if (body.method === "tools/list") {
        return json({
          tools: Object.entries(tools).map(([name, t]) => ({
            name,
            description: t.description,
            // cast: zodToJsonSchema's generics hit TS2589 (too deep) on nested schemas
            inputSchema: zodToJsonSchema(t.input as any),
          })),
        });
      }

      if (body.method === "tools/call") {
        const name = body.params?.name ?? "";
        const tool = tools[name];
        if (!tool) {
          return json({ error: `Unknown tool: ${name}` }, 404);
        }
        const parsed = tool.input.safeParse(body.params?.arguments ?? {});
        if (!parsed.success) {
          return json({ error: "Invalid arguments", issues: parsed.error.issues }, 400);
        }
        const text = await tool.run(parsed.data);
        return json({ content: [{ type: "text", text }] });
      }

      return json({ error: "Method not supported" }, 400);
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : String(error) }, 500);
    }
  },
};
