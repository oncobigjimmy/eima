import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import {
  LATEST_PROTOCOL_VERSION,
  ListResourcesRequestSchema,
  McpError,
  ErrorCode,
  ReadResourceRequestSchema
} from '@modelcontextprotocol/sdk/types.js';
import { getLlmsText, llmsPath } from '$lib/server/agent-content';
import { site } from '$lib/site';

const serverInfo = { name: 'eima-salut', title: site.name, version: '1.0.0' };
const description = 'Información pública de EIMA SALUT y del programa Empenta.';
const capabilities = { resources: {} };
const resource = {
  name: 'eima-salut-website',
  title: site.name,
  description,
  uri: site.url + llmsPath,
  mimeType: 'text/plain'
};

export const serverCard = {
  version: '1.0',
  serverInfo,
  description,
  protocolVersion: LATEST_PROTOCOL_VERSION,
  transport: { type: 'streamable-http', endpoint: site.url + '/mcp' },
  capabilities,
  resources: [resource],
  authentication: { required: false, schemes: [] }
};

export function createAgentServer() {
  const server = new Server(serverInfo, { capabilities });
  server.setRequestHandler(ListResourcesRequestSchema, () => ({ resources: [resource] }));
  server.setRequestHandler(ReadResourceRequestSchema, ({ params }) => {
    if (params.uri !== resource.uri) {
      throw new McpError(ErrorCode.InvalidParams, 'Unknown resource URI');
    }

    return {
      contents: [{ uri: resource.uri, mimeType: resource.mimeType, text: getLlmsText() }]
    };
  });
  return server;
}
