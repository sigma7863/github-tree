import { createSignal, For, Show } from 'solid-js';
import { render } from 'solid-js/web';
import { fetchRepositoryTree, parseGitHubUrl, TreeNode, buildTreeStructure } from './api';
import 'virtual:uno.css';
import '../styles/main.css';

function App() {
  const [repoUrl, setRepoUrl] = createSignal('');
  const [treeData, setTreeData] = createSignal<TreeNode[]>([]);
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal('');
  const [excludeExtensions, setExcludeExtensions] = createSignal('');

  const handleFetchRepository = async () => {
    setError('');
    setTreeData([]);
    
    const parsed = parseGitHubUrl(repoUrl());
    if (!parsed) {
      setError('Invalid GitHub URL format. Use: https://github.com/owner/repo');
      return;
    }

    setLoading(true);
    try {
      const tree = await fetchRepositoryTree(parsed.owner, parsed.repo);
      const nodes = buildTreeStructure(tree.tree);
      setTreeData(nodes);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch repository');
    } finally {
      setLoading(false);
    }
  };

  const getFileIcon = (type: string, path: string) => {
    if (type === 'tree') return '📁';
    const ext = path.split('.').pop()?.toLowerCase();
    const icons: Record<string, string> = {
      'ts': '📘',
      'tsx': '⚛️',
      'js': '📙',
      'jsx': '⚛️',
      'json': '📋',
      'css': '🎨',
      'html': '🌐',
      'md': '📝',
      'py': '🐍',
      'java': '☕',
      'go': '🐹',
      'rs': '🦀',
      'yml': '⚙️',
      'yaml': '⚙️',
      'lock': '🔒',
      'git': '🔧',
    };
    return icons[ext || ''] || '📄';
  };

  const getIndentLevel = (path: string) => {
    return (path.match(/\//g) || []).length;
  };

  const getFileName = (path: string) => {
    return path.split('/').pop() || path;
  };

  const getTreePrefix = (path: string) => {
    const indent = getIndentLevel(path);
    if (indent === 0) return '';
    return '│   '.repeat(Math.max(0, indent - 1)) + '├── ';
  };

  const getFileExtension = (path: string) => {
    return path.split('.').pop()?.toLowerCase() || '';
  };

  const shouldShowItem = (item: TreeNode) => {
    if (!excludeExtensions()) return true;
    const extensions = excludeExtensions()
      .split(',')
      .map(ext => ext.trim().toLowerCase())
      .filter(ext => ext.length > 0);
    
    const fileExt = getFileExtension(item.path);
    return !extensions.includes(fileExt);
  };

  const getFilteredTreeData = () => {
    return treeData().filter(shouldShowItem);
  };

  const getItemCount = () => {
    const filtered = getFilteredTreeData();
    const total = treeData().length;
    return filtered.length === total ? total : `${filtered.length}/${total}`;
  };

  return (
    <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      {/* Header */}
      <header class="border-b border-gray-700 bg-gray-800/50 backdrop-blur sticky top-0 z-10">
        <div class="max-w-6xl mx-auto px-4 py-6">
          <h1 class="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            GitHub Tree Visualizer
          </h1>
          <p class="text-gray-400 text-sm">Explore repository structures with filtering</p>
        </div>
      </header>

      {/* Main Content */}
      <main class="max-w-6xl mx-auto px-4 py-8">
        {/* Input Section */}
        <div class="space-y-4 mb-8">
          <div class="flex gap-2">
            <input
              type="text"
              placeholder="Enter GitHub repository URL (e.g., https://github.com/owner/repo)"
              value={repoUrl()}
              onInput={(e) => setRepoUrl(e.currentTarget.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleFetchRepository()}
              class="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />
            <button
              onClick={handleFetchRepository}
              disabled={loading()}
              class="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium transition"
            >
              {loading() ? 'Loading...' : 'Fetch'}
            </button>
          </div>

          {/* Filter Input */}
          <div class="space-y-2">
            <label class="text-sm text-gray-400">Exclude Extensions (optional)</label>
            <input
              type="text"
              placeholder="Enter extensions to exclude (e.g., lock,json,md)"
              value={excludeExtensions()}
              onInput={(e) => setExcludeExtensions(e.currentTarget.value)}
              class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition text-sm"
            />
            <p class="text-xs text-gray-500">
              Comma-separated list of extensions to hide (e.g., lock, json, md, yml)
            </p>
          </div>
        </div>

        {/* Error Message */}
        <Show when={error()}>
          <div class="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 mb-6">
            {error()}
          </div>
        </Show>

        {/* Tree View */}
        <Show when={treeData().length > 0}>
          <div class="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden">
            <div class="p-4 border-b border-gray-700 bg-gray-800/30 flex justify-between items-center">
              <p class="text-sm text-gray-400">
                {getItemCount()} items
              </p>
              <Show when={excludeExtensions()}>
                <p class="text-xs text-green-400">
                  Filtering: {excludeExtensions()}
                </p>
              </Show>
            </div>
            <div class="p-4 font-mono text-sm text-gray-300 overflow-x-auto">
              <For each={getFilteredTreeData()}>
                {(item) => {
                  const fileName = getFileName(item.path);
                  const prefix = getTreePrefix(item.path);
                  const icon = getFileIcon(item.type, item.path);

                  return (
                    <div class="hover:bg-gray-700/20 transition py-1 px-2 rounded">
                      <div>{prefix}{icon} {fileName}</div>
                    </div>
                  );
                }}
              </For>
            </div>
          </div>
        </Show>

        {/* Empty State */}
        <Show when={!loading() && treeData().length === 0 && !error()}>
          <div class="text-center py-16">
            <div class="text-4xl mb-4">🌳</div>
            <p class="text-gray-400">Enter a GitHub repository URL to visualize its structure</p>
          </div>
        </Show>
      </main>
    </div>
  );
}

// Mount the app
const root = document.getElementById('app');
if (root) {
  render(() => <App />, root);
}
