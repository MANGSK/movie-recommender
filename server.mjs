// Serves index.html and the movie catalog's MCP server at /api/mcp.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { MOVIE_TOOLS, SEARCH_MOVIES, GET_MOVIE, searchMovies, getMovie } from './catalog.mjs';
import { prepareMcp } from './cors.mjs';

const PORT = process.env.PORT ?? 7200;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '';

function movieServer() {
  const server = new Server({ name: 'movie-recommender', version: '0.1.0' }, { capabilities: { tools: {} } });
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: MOVIE_TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (params.name === SEARCH_MOVIES) {
      const found = searchMovies(params.arguments ?? {});
      if ('error' in found) return { isError: true, content: [{ type: 'text', text: found.error }] };
      return { content: [{ type: 'text', text: JSON.stringify(found.movies) }] };
    }
    if (params.name === GET_MOVIE) {
      const found = getMovie(params.arguments ?? {});
      if ('error' in found) return { isError: true, content: [{ type: 'text', text: found.error }] };
      return { content: [{ type: 'text', text: JSON.stringify(found.movie) }] };
    }
    return { isError: true, content: [{ type: 'text', text: `Unknown tool ${params.name}` }] };
  });
  return server;
}

async function handleMcp(request, response) {
  if (prepareMcp(request, response, ALLOWED_ORIGIN)) return;
  const server = movieServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => { void transport.close(); void server.close(); });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(request, response) {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const file = pathname === '/styles.css' ? 'styles.css' : 'index.html';
  const type = file.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/html; charset=utf-8';
  const page = await readFile(new URL(`./${file}`, import.meta.url));
  response.writeHead(200, { 'content-type': type }).end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const handled = pathname === '/api/mcp' ? handleMcp(request, response) : handlePage(request, response);
  handled.catch((error) => { console.error(error); response.writeHead(500).end(); });
}).listen(PORT, () => console.log(`Movie Recommender on http://localhost:${PORT}`));
