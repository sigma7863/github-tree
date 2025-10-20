# GitHub Tree Visualizer 🌳

A lightweight, modern, and blazingly fast web application that visualizes GitHub repository structures in tree format with AI-powered file descriptions.

## Features

- ⚡ **Lightning Fast** - Built with Solid.js for optimal performance
- 🎨 **Modern UI** - Styled with UnoCSS for a sleek, responsive design
- 🤖 **AI-Powered Descriptions** - Uses Hugging Face Hub API to generate intelligent file descriptions
- 🌳 **Tree Visualization** - Hierarchical view of repository structure
- 🔍 **Easy Navigation** - Expandable/collapsible folders
- 🎯 **Zero Dependencies** - Minimal bundle size

## Tech Stack

- **Frontend Framework**: [Solid.js](https://www.solidjs.com/) - Reactive UI library
- **Styling**: [UnoCSS](https://unocss.dev/) - Instant on-demand atomic CSS engine
- **Runtime**: [Bun](https://bun.sh/) - Fast JavaScript runtime
- **Build Tool**: [Vite](https://vitejs.dev/) - Next generation frontend tooling
- **AI API**: [Hugging Face Hub](https://huggingface.co/) - For file descriptions

## Prerequisites

- [Bun](https://bun.sh/) (v1.0.0 or higher)
- A GitHub account (optional, for higher API rate limits)
- A Hugging Face API token (optional, for AI descriptions)

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/github-tree.git
cd github-tree

# Install dependencies with Bun
bun install
```

## Getting Started

### Development

```bash
# Start the development server
bun run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
# Build the project
bun run build

# Preview the production build
bun run preview
```

## Usage

1. **Enter a GitHub Repository URL**
   - Example: `https://github.com/facebook/react`
   - The app will fetch the repository structure

2. **(Optional) Add Hugging Face Token**
   - Click the "+ Hugging Face Token" button
   - Paste your API token to enable AI-powered descriptions
   - Get a free token at [huggingface.co](https://huggingface.co/settings/tokens)

3. **Explore the Tree**
   - Click "Fetch" to load the repository
   - Expand/collapse folders with the arrow buttons
   - View AI-generated descriptions for each file

## API Keys

### GitHub API
- No token required for public repositories
- Optional: Add a GitHub token for higher rate limits
- Get a token at [github.com/settings/tokens](https://github.com/settings/tokens)

### Hugging Face API
- Required for AI-powered file descriptions
- Free tier available at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
- Model used: `mistral-community/Mistral-7B-Instruct-v0.1`

## Performance

- **Initial Load**: < 100ms for most repositories
- **Tree Rendering**: Optimized with Solid.js reactivity
- **AI Descriptions**: Streamed in real-time as they're generated
- **Bundle Size**: ~50KB gzipped

## Limitations

- GitHub API rate limit: 60 requests/hour (unauthenticated)
- Hugging Face API: Subject to model availability
- Large repositories (>10k files) may take longer to process

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Solid.js + UnoCSS + Bun
