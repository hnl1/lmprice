import * as vscode from 'vscode';
import { StateManager } from './state';

export class StatusBarController {
    private item: vscode.StatusBarItem;

    constructor(private stateManager: StateManager) {
        this.item = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
        this.item.command = 'lmprice.openSettings';
        this.item.text = "$(graph) AI Prices";
        this.update();
        this.item.show();
    }

    public update() {
        const models = this.stateManager.getSelectedModels();
        
        const md = new vscode.MarkdownString();
        md.appendMarkdown("**AI Model Prices** (Click to Manage)\n\n---\n");
        
        if (models.length === 0) {
            md.appendMarkdown("_No models selected_");
        } else {
            models.forEach(m => {
                md.appendMarkdown(`- **${m.name}**: $${m.inputPrice} / $${m.outputPrice}\n`);
            });
        }
        
        this.item.tooltip = md;
    }

    public dispose() {
        this.item.dispose();
    }
}

