// GitHub API utilities
export async function fetchRepositoryTree(owner: string, repo: string, token?: string) {
  const headers: HeadersInit = {
    'Accept': 'application/vnd.github.v3.raw',
  };
  
  if (token) {
    headers['Authorization'] = `token ${token}`;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/main?recursive=1`, {
      headers,
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Failed to fetch repository tree:', error);
    throw error;
  }
}

export interface TreeNode {
  path: string;
  type: 'blob' | 'tree';
  sha: string;
  url: string;
  size?: number;
  description?: string;
  loading?: boolean;
}

export function buildTreeStructure(items: any[]): TreeNode[] {
  return items.map(item => ({
    path: item.path,
    type: item.type,
    sha: item.sha,
    url: item.url,
    size: item.size,
  }));
}

// Hugging Face API utilities
const HF_API_URL = 'https://api-inference.huggingface.co/models/mistral-community/Mistral-7B-Instruct-v0.1';

export async function generateFileDescription(filePath: string, fileContent?: string, hfToken?: string): Promise<string> {
  if (!hfToken) {
    return 'API token not provided';
  }

  const prompt = `Provide a brief, one-line description of this file in English:
File: ${filePath}
${fileContent ? `Content preview: ${fileContent.substring(0, 200)}...` : ''}

Description:`;

  try {
    const response = await fetch(HF_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${hfToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 50,
          temperature: 0.7,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Hugging Face API error: ${response.statusText}`);
    }

    const result = await response.json();
    const text = result[0]?.generated_text || '';
    
    // Extract the description part after "Description:"
    const descriptionMatch = text.match(/Description:\s*(.+?)(?:\n|$)/);
    return descriptionMatch ? descriptionMatch[1].trim() : 'Unable to generate description';
  } catch (error) {
    console.error('Failed to generate description:', error);
    return 'Error generating description';
  }
}

export function parseGitHubUrl(url: string): { owner: string; repo: string } | null {
  try {
    const urlObj = new URL(url);
    const parts = urlObj.pathname.split('/').filter(Boolean);
    
    if (parts.length >= 2) {
      return {
        owner: parts[0],
        repo: parts[1].replace('.git', ''),
      };
    }
  } catch {
    return null;
  }
  return null;
}
