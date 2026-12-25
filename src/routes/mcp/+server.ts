import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createAgentServer } from '$lib/server/agent-mcp';
import { site } from '$lib/site';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, url, setHeaders }) => {
  setHeaders({ 'Cache-Control': 'no-store' });
  const server = createAgentServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
    enableDnsRebindingProtection: true,
    allowedOrigins: [site.url, url.origin]
  });

  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
};
