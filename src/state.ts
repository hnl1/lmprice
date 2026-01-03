import * as vscode from 'vscode';
import { ModelData, ALL_MODELS } from './models';

export class StateManager {
    private static readonly KEY_SELECTED_MODELS = 'selectedModelIds';

    constructor(private context: vscode.ExtensionContext) {}

    // Get selected models in user-defined order
    public getSelectedModels(): ModelData[] {
        const savedIds = this.context.globalState.get<string[]>(StateManager.KEY_SELECTED_MODELS) || [];
        
        // Map IDs to actual model data
        const models: ModelData[] = [];
        savedIds.forEach(id => {
            const m = ALL_MODELS.find(x => x.id === id);
            if (m) models.push(m);
        });

        // Add defaults if empty (first run)
        if (models.length === 0) {
            return [
                ALL_MODELS.find(m => m.id === 'claude-3-5-sonnet')!,
                ALL_MODELS.find(m => m.id === 'gpt-4o')!
            ].filter(Boolean);
        }

        return models;
    }

    // Get all models (for the "Available" list)
    public getAllModels(): ModelData[] {
        return ALL_MODELS;
    }

    // Update selection (and order)
    public async updateSelection(modelIds: string[]): Promise<void> {
        await this.context.globalState.update(StateManager.KEY_SELECTED_MODELS, modelIds);
    }
}

