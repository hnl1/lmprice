export interface ModelData {
    id: string;
    name: string;
    provider: string; // 'OpenAI', 'Anthropic', etc.
    inputPrice: number; // $ per 1M tokens
    outputPrice: number; // $ per 1M tokens
}

export const ALL_MODELS: ModelData[] = [
    // Anthropic
    { id: 'claude-4-opus', name: 'Claude 4 Opus', provider: 'Anthropic', inputPrice: 15.0, outputPrice: 75.0 },
    { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', inputPrice: 3.0, outputPrice: 15.0 },
    { id: 'claude-4-sonnet-1m', name: 'Claude 4 Sonnet 1M', provider: 'Anthropic', inputPrice: 6.0, outputPrice: 22.5 },
    { id: 'claude-4-1-opus', name: 'Claude 4.1 Opus', provider: 'Anthropic', inputPrice: 15.0, outputPrice: 75.0 },
    { id: 'claude-4-5-haiku', name: 'Claude 4.5 Haiku', provider: 'Anthropic', inputPrice: 1.0, outputPrice: 5.0 },
    { id: 'claude-4-5-opus', name: 'Claude 4.5 Opus', provider: 'Anthropic', inputPrice: 5.0, outputPrice: 20.0 },
    { id: 'claude-4-5-sonnet', name: 'Claude 4.5 Sonnet', provider: 'Anthropic', inputPrice: 3.0, outputPrice: 15.0 },

    // Cursor
    { id: 'composer-1', name: 'Composer 1', provider: 'Cursor', inputPrice: 1.25, outputPrice: 10.0 },

    // Google
    { id: 'gemini-2-5-flash', name: 'Gemini 2.5 Flash', provider: 'Google', inputPrice: 0.3, outputPrice: 2.5 },
    { id: 'gemini-3-flash', name: 'Gemini 3 Flash', provider: 'Google', inputPrice: 0.5, outputPrice: 3.0 },
    { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', inputPrice: 2.0, outputPrice: 12.0 },

    // OpenAI
    { id: 'gpt-4-1', name: 'GPT 4.1', provider: 'OpenAI', inputPrice: 2.0, outputPrice: 8.0 },
    { id: 'gpt-5', name: 'GPT-5', provider: 'OpenAI', inputPrice: 1.25, outputPrice: 10.0 },
    { id: 'gpt-5-fast', name: 'GPT-5 Fast', provider: 'OpenAI', inputPrice: 2.5, outputPrice: 20.0 },
    { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', inputPrice: 0.25, outputPrice: 2.0 },
    { id: 'gpt-5-nano', name: 'GPT-5 Nano', provider: 'OpenAI', inputPrice: 0.05, outputPrice: 0.4 },
    { id: 'gpt-5-codex', name: 'GPT-5-Codex', provider: 'OpenAI', inputPrice: 1.25, outputPrice: 10.0 },
    { id: 'gpt-5-pro', name: 'GPT-5-Pro', provider: 'OpenAI', inputPrice: 15.0, outputPrice: 120.0 },
    { id: 'gpt-5-1', name: 'GPT-5.1', provider: 'OpenAI', inputPrice: 1.25, outputPrice: 10.0 },
    { id: 'gpt-5-1-codex', name: 'GPT-5.1 Codex', provider: 'OpenAI', inputPrice: 1.25, outputPrice: 10.0 },
    { id: 'gpt-5-1-codex-max', name: 'GPT-5.1 Codex Max', provider: 'OpenAI', inputPrice: 1.25, outputPrice: 10.0 },
    { id: 'gpt-5-1-codex-mini', name: 'GPT-5.1 Codex Mini', provider: 'OpenAI', inputPrice: 0.25, outputPrice: 2.0 },
    { id: 'gpt-5-2', name: 'GPT-5.2', provider: 'OpenAI', inputPrice: 1.75, outputPrice: 14.0 },
    { id: 'o3', name: 'o3', provider: 'OpenAI', inputPrice: 2.0, outputPrice: 8.0 },

    // xAI
    { id: 'grok-code', name: 'Grok Code', provider: 'xAI', inputPrice: 0.2, outputPrice: 1.5 },
];
