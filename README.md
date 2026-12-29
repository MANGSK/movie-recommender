# Movie Recommender

A movie recommender chatbot built with [AI Connect](https://github.com/tensorpass/aiconnect). The AI searches a 25-movie catalog by genre, mood, decade, rating or runtime — and answers on the visitor's own AI account through [AI Wallet](https://chromewebstore.google.com/detail/ai-wallet/gkmgamdkmlidbjfmheeghkcjdofdafge).

## Run it

```bash
npm install
node server.mjs
```

Open `http://localhost:7200` in a browser with AI Wallet installed, then ask something like:

- "Something mind-bending like Inception"
- "A heartwarming movie under 2 hours"
- "Best rated thrillers"
- "A fun movie from the 2020s"

## How it works

The page loads the AI Connect Web Component (`<aiconnect-chat>`) from jsDelivr. The server exposes the movie catalog as an MCP server at `/api/mcp` with two tools:

- **search_movies** — filter by genre, mood, decade, max runtime or min rating
- **get_movie** — look up full details by title

The visitor's own AI (Claude, ChatGPT, Gemini, etc.) calls these tools to search the catalog before each recommendation.

## Stack

- Plain HTML + CSS, no build step
- Node.js HTTP server
- [MCP SDK](https://www.npmjs.com/package/@modelcontextprotocol/sdk) for Streamable HTTP
- [AI Connect Elements](https://www.npmjs.com/package/@tensorpass/aiconnect-elements) via CDN

## License

Apache-2.0
