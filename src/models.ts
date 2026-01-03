export interface ModelData {
    id: string;
    name: string;
    provider: string; // 'OpenAI', 'Anthropic', etc.
    inputPrice: number; // $ per 1M tokens
    outputPrice: number; // $ per 1M tokens
}

export const ALL_MODELS: ModelData[] = [
    { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', inputPrice: 3.0, outputPrice: 15.0 },
    { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', inputPrice: 15.0, outputPrice: 75.0 },
    { id: 'claude-3-haiku', name: 'Claude 3 Haiku', provider: 'Anthropic', inputPrice: 0.25, outputPrice: 1.25 },
    { id: 'gpt-4o', name: 'GPT-4o', provider: 'OpenAI', inputPrice: 2.5, outputPrice: 10.0 },
    { id: 'gpt-4o-mini', name: 'GPT-4o-mini', provider: 'OpenAI', inputPrice: 0.15, outputPrice: 0.60 },
    { id: 'o1-preview', name: 'o1-preview', provider: 'OpenAI', inputPrice: 15.0, outputPrice: 60.0 },
    { id: 'o1-mini', name: 'o1-mini', provider: 'OpenAI', inputPrice: 3.0, outputPrice: 12.0 },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', provider: 'Google', inputPrice: 3.5, outputPrice: 10.5 },
    { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash', provider: 'Google', inputPrice: 0.35, outputPrice: 1.05 },
    { id: 'deepseek-coder', name: 'DeepSeek Coder', provider: 'DeepSeek', inputPrice: 0.14, outputPrice: 0.28 },
];

