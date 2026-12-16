import {
  createMcpHandler,
  hostHeaderValidationResponse,
  McpServer,
} from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { prisma } from "@/src/lib/dbconnection";
import { publicDoctorFields } from "@/src/app/api/doctors/public-fields";

const allowedHosts = (
  process.env.MCP_ALLOWED_HOSTS ?? "localhost,127.0.0.1,[::1],mcp.wecurify.com"
)
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

const mcpHandler = createMcpHandler(() => {
  const server = new McpServer({
    name: "wecurify",
    version: "1.0.0",
  });

  server.registerTool(
    "getDoctors",
    {
      description: "Get public profiles for wecurify doctors",
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const doctors = await prisma.doctors.findMany({
          where: { role: "DOCTOR" },
          select: publicDoctorFields,
          orderBy: { name: "asc" },
        });
        return {
          content: [{ type: "text", text: JSON.stringify(doctors) }],
        };
      } catch (error) {
        console.error(" mcp fetch doctors failed: ", error);
        return {
          content: [{ type: "text", text: "unable to retrieve doctors" }],
          isError: true,
        };
      }
    },
  );

  server.registerTool(
    "getFAQ",
    {
      description: "Get WeCurify frequently asked questions and answers",
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const faq = await prisma.fAQ.findMany({
          select: {
            id: true,
            question: true,
            answer: true,
          },
          orderBy: { id: "asc" },
        });
        return {
          content: [{ type: "text", text: JSON.stringify(faq) }],
        };
      } catch (error) {
        console.error(" mcp fetch faqs failed: ", error);
        return {
          content: [{ type: "text", text: "unable to retrieve faqs" }],
          isError: true,
        };
      }
    },
  );
  return server;
});

async function handleMcpRequest(req: Request): Promise<Response> {
  const invalidHost = hostHeaderValidationResponse(req, allowedHosts);
  return invalidHost ?? mcpHandler.fetch(req);
}

export const GET = handleMcpRequest;
export const POST = handleMcpRequest;
export const DELETE = handleMcpRequest;
