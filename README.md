# 🔬 Research Paper Fetcher MCP

<div align="center">

**Intelligent research paper discovery and management with AI-powered summaries**

[![CI](https://github.com/preksha2166/Research_Paper_Fetcher_MCP/actions/workflows/ci.yml/badge.svg)](https://github.com/preksha2166/Research_Paper_Fetcher_MCP/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-007ACC?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)

[**🚀 Quick Start**](#-quick-start) • [**📖 Documentation**](#-api-reference) • [**☁️ Deploy**](#️-cloudflare-workers-deployment) • [**🤝 Contribute**](#-contributing)

</div>

---

## ⚡ Features

- 🎯 **Multi-Source Discovery** - Search across arXiv, IEEE Xplore, Springer, PubMed, CrossRef
- 🤖 **AI-Powered Summaries** - Intelligent summaries using Groq LLM (fast & cost-effective)
- 📊 **Advanced Filtering** - Filter by year, journal, open-access, citation count
- 📝 **Citation Export** - Support for BibTeX, APA, IEEE, MLA formats
- 📄 **PDF Retrieval** - Direct download when available
- 💾 **Workspace Integration** - Save to Notion, OwnCloud, local files
- 🌐 **Edge Computing** - Deploy on Cloudflare Workers for global performance

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Groq API key (for AI summaries)
- Optional: IEEE, Springer API keys for enhanced search

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/preksha2166/Research_Paper_Fetcher_MCP.git
   cd Research_Paper_Fetcher_MCP
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example file, then fill in the keys you have
   cp .env.example .env
   ```
   Only `GROQ_API_KEY` is needed (for `generate_summary`). arXiv, PubMed and
   Crossref search work without keys; IEEE and Springer are used only when
   their keys are set.

4. **Build and start**
   ```bash
   npm run build
   npm run dev
   ```

### Interactive Client

```bash
# Use the built-in interactive client
node mcp-client.js

# Available commands:
search machine learning    # Search for papers
summary <paperId>          # Generate AI summary
export bibtex <ids>        # Export citations
```

## ☁️ Cloudflare Workers Deployment

Deploy globally with edge computing for maximum performance.

### Prerequisites

```bash
# Install Wrangler CLI
npm install -g wrangler

# Authenticate with Cloudflare
wrangler login
```

### Deploy

```bash
# Deploy to staging
npm run deploy:staging

# Deploy to production
npm run deploy:production

# Set secrets
wrangler secret put GROQ_API_KEY
wrangler secret put IEEE_API_KEY
wrangler secret put SPRINGER_API_KEY
```

### Environment Configuration

| Variable | Description | Required |
|----------|-------------|----------|
| `GROQ_API_KEY` | Groq LLM API key for summaries | ✅ |
| `IEEE_API_KEY` | IEEE Xplore API access | ❌ |
| `SPRINGER_API_KEY` | Springer Nature API access | ❌ |
| `NODE_ENV` | Environment (production/development) | ✅ |

## 🏗️ Architecture

<details>
<summary>Click to expand project structure</summary>

```
src/
├── index.ts                 # Main MCP server entry point
├── worker.ts                # Cloudflare Workers entry point
├── tools/                   # MCP tool implementations
│   ├── search-papers.ts     # Paper search tool
│   ├── generate-summary.ts  # AI summary generation
│   ├── export-citations.ts  # Citation export tool
│   ├── fetch-pdf.ts         # PDF download tool
│   └── save-workspace.ts    # Workspace integration
├── services/                # External API clients
│   ├── arxiv.ts            # arXiv API client
│   ├── ieee.ts             # IEEE Xplore API client
│   ├── springer.ts         # Springer API client
│   ├── pubmed.ts           # PubMed API client
│   ├── crossref.ts         # CrossRef API client
│   ├── groq-client.ts      # Groq LLM integration
│   ├── notion.ts           # Notion API client
│   └── owncloud.ts         # OwnCloud integration
├── types/                   # TypeScript type definitions
└── utils/                   # Utility functions
```
</details>

## 🔌 Claude Desktop Integration

Run `npm run build` first, then add the server to `claude_desktop_config.json`:

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

Use the **absolute** path to `dist/index.js` (on Windows, escape backslashes or use
forward slashes). Restart Claude Desktop after saving.

```json
{
  "mcpServers": {
    "research-paper-fetcher": {
      "command": "node",
      "args": ["/absolute/path/to/Research_Paper_Fetcher_MCP/dist/index.js"],
      "env": {
        "GROQ_API_KEY": "your_groq_key_here",
        "IEEE_API_KEY": "your_ieee_key_here",
        "SPRINGER_API_KEY": "your_springer_key_here"
      }
    }
  }
}
```

### Claude Code

```bash
npm run build
claude mcp add research-paper-fetcher \
  -e GROQ_API_KEY=your_groq_key_here \
  -- node /absolute/path/to/Research_Paper_Fetcher_MCP/dist/index.js
```

Check it with `claude mcp list`, or `/mcp` inside a session.

## 📊 Data Sources

| Source | API Required | Description | Coverage |
|--------|--------------|-------------|-----------|
| **arXiv** | ❌ Free | Preprint repository | Physics, Math, CS |
| **IEEE Xplore** | ⭐ Enhanced | IEEE publications | Engineering, Technology |
| **Springer** | ⭐ Enhanced | Springer publications | All disciplines |
| **PubMed** | ❌ Free | Medical research | Medicine, Life Sciences |
| **CrossRef** | ❌ Free | DOI resolution | All disciplines |

## 🤖 AI-Powered Features

### Summary Generation
- **Groq LLM Integration** - Fast, cost-effective AI summaries
- **Multiple Types** - Brief, detailed, methodology, findings
- **Fallback Support** - Abstract-based summaries if AI unavailable
- **Smart Caching** - Reduced API calls and faster responses

## 📖 Usage Examples

### Basic Paper Search

```bash
# Interactive client
node mcp-client.js

# Commands
search "machine learning transformers"
summary arxiv:2106.04560
export bibtex paper1 paper2 paper3
fetch_pdf arxiv:2106.04560
```

### MCP Tool Usage

```typescript
// Search for papers with advanced filtering
await searchPapers({
  query: "neural networks",
  sources: ["arxiv", "ieee"],
  filters: {
    yearRange: { start: 2020, end: 2024 },
    openAccess: true,
    minCitations: 10
  },
  limit: 50
});

// Generate AI summary
await generateSummary({
  paperId: "arxiv:2106.04560",
  summaryType: "detailed" // brief, detailed, methodology, findings
});

// Export citations
await exportCitations({
  paperIds: ["arxiv:2106.04560", "doi:10.1038/nature12373"],
  format: "bibtex" // bibtex, apa, ieee, mla
});
```

### Advanced Filtering

```typescript
const results = await searchPapers({
  query: "deep learning",
  sources: ["arxiv", "springer", "ieee"],
  filters: {
    yearRange: { start: 2020, end: 2024 },
    authors: ["Geoffrey Hinton", "Yann LeCun"],
    venues: ["NIPS", "ICML", "Nature"],
    categories: ["cs.AI", "cs.LG"],
    openAccess: true,
    minCitations: 100
  },
  sortBy: "citations", // relevance, date, citations
  limit: 25
});
```

## 🛠️ API Reference

### Available Tools

| Tool Name | Description | Parameters |
|-----------|-------------|------------|
| `search_papers` | Search arXiv, PubMed, Crossref (and IEEE/Springer with keys) | `query`, `filters` (`yearFrom`, `yearTo`, `openAccessOnly`, `maxResults`, `sortBy`) |
| `generate_summary` | AI summary of a paper via Groq | `paperId`, `summaryType` (`brief`, `detailed`, `methodology`, `findings`) |
| `export_citations` | Format papers as citations | `papers`, `format` (`bibtex`, `apa`, `ieee`, `mla`; default `bibtex`) |
| `fetch_pdf` | Download a paper's PDF when one is available | `paper`, `saveLocation` |
| `save_to_workspace` | Save results to a workspace | `papers`, `workspace` (`local`, `notion`, `owncloud`), `workspaceConfig` |

### Response Schema

```typescript
interface Paper {
  id: string;
  title: string;
  abstract: string;
  authors: Author[];
  publicationDate: string;
  venue: string;
  citations: number;
  url: string;
  pdfUrl?: string;
  categories: string[];
  source: DataSource;
}
```

## 🧪 Development

### Project Structure

```
├── src/
│   ├── index.ts          # MCP server entry point (stdio)
│   ├── worker.ts         # Cloudflare Workers entry point
│   ├── tools/            # One file per MCP tool
│   ├── services/         # arXiv, PubMed, Crossref, IEEE, Springer, Groq clients
│   ├── types/            # TypeScript type definitions
│   └── utils/            # PDF download and rate limiting helpers
├── test-server.js        # Smoke test: starts the server and lists its tools
├── mcp-client.js         # Interactive command-line client
└── dist/                 # Built output (npm run build)
```

### Checks

```bash
npm run typecheck     # TypeScript validation (tsc --noEmit)
npm run build         # Compile to dist/
npm run test:smoke    # Start the built server and check it lists its tools
```

CI runs the same three on every push and pull request.

## 🤝 Contributing

Contributions are welcome.

1. Open an issue describing the bug or idea
2. Create a branch (`git checkout -b fix/short-name`)
3. Run `npm run typecheck && npm run build && npm run test:smoke`
4. Open a pull request that references the issue

## 🐛 Troubleshooting

### Common Issues

**API Rate Limiting**
- Implement exponential backoff
- Consider upgrading to higher-tier API plans
- Use caching to reduce API calls

**Connection Timeouts**
- Check network connectivity
- Increase timeout values in configuration
- Verify API endpoints are accessible

**Invalid API Keys**
- Ensure keys are correctly set in `.env`
- Verify key permissions with service providers
- Check for key expiration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Model Context Protocol](https://modelcontextprotocol.io/) for the foundational framework
- [Anthropic](https://anthropic.com/) for Claude integration capabilities
- Academic data providers: arXiv, PubMed, Semantic Scholar, bioRxiv

## 📞 Support

- 🐛 [Report bugs](https://github.com/preksha2166/Research_Paper_Fetcher_MCP/issues)
- 💡 [Request features](https://github.com/preksha2166/Research_Paper_Fetcher_MCP/issues)
- 📧 [Contact maintainer](mailto:preksha2166@example.com)

---
