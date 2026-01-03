import * as vscode from 'vscode';
import { StateManager } from './state';
import { StatusBarController } from './statusBar';
import { SidebarProvider } from './sidebarProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('LM Price Extension Activated');

    // 1. Initialize State Manager
    const stateManager = new StateManager(context);

    // 2. Initialize Status Bar
    const statusBar = new StatusBarController(stateManager);
    context.subscriptions.push(statusBar);

    // 3. Register Sidebar Provider
    const sidebarProvider = new SidebarProvider(context.extensionUri, stateManager, statusBar);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(SidebarProvider.viewType, sidebarProvider)
    );

    // 4. Register Command to open sidebar
    context.subscriptions.push(vscode.commands.registerCommand('lmprice.openSettings', () => {
        // Focus the sidebar view
        vscode.commands.executeCommand('lmprice.settingsView.focus');
    }));
}

export function deactivate() {}
