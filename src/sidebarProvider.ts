import * as vscode from 'vscode';
import { StateManager } from './state';
import { StatusBarController } from './statusBar';
import { ALL_MODELS, ModelData } from './models';

export class SidebarProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'lmprice.settingsView';
    private _view?: vscode.WebviewView;

    constructor(
        private readonly _extensionUri: vscode.Uri,
        private readonly stateManager: StateManager,
        private readonly statusBar: StatusBarController
    ) {}

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

        // Handle messages from the webview
        webviewView.webview.onDidReceiveMessage(async (data) => {
            switch (data.type) {
                case 'updateOrder':
                    // data.value is array of model IDs
                    await this.stateManager.updateSelection(data.value);
                    this.statusBar.update();
                    break;
                case 'webviewLoaded':
                    this.sendCurrentState();
                    break;
            }
        });
    }

    public sendCurrentState() {
        if (this._view) {
            const selected = this.stateManager.getSelectedModels();
            // All models, sorted by provider then name
            const available = [...ALL_MODELS].sort((a, b) => a.provider.localeCompare(b.provider) || a.name.localeCompare(b.name));
            
            this._view.webview.postMessage({
                type: 'state',
                selected: selected,
                allModels: available
            });
        }
    }

    private _getHtmlForWebview(webview: vscode.Webview) {
        // We will inline styles and scripts for simplicity in this demo
        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Model Manager</title>
            <style>
                body { font-family: var(--vscode-font-family); padding: 10px; color: var(--vscode-foreground); }
                h3 { font-size: 11px; text-transform: uppercase; opacity: 0.7; margin: 20px 0 10px; }
                
                .section { margin-bottom: 20px; }
                
                .model-list { list-style: none; padding: 0; margin: 0; }
                
                .model-item { 
                    background: var(--vscode-editor-background);
                    border: 1px solid var(--vscode-widget-border);
                    padding: 8px;
                    margin-bottom: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-radius: 4px;
                    cursor: grab;
                }
                
                .model-item:hover { background: var(--vscode-list-hoverBackground); }
                
                .model-info { flex: 1; }
                .model-name { font-weight: bold; display: block; }
                .model-price { font-size: 0.85em; opacity: 0.8; margin-top: 2px; display: block;}
                .model-provider { font-size: 0.8em; opacity: 0.6; display: inline-block; background: var(--vscode-badge-background); color: var(--vscode-badge-foreground); padding: 1px 4px; border-radius: 2px; margin-right: 6px; }

                .action-btn {
                    background: none; border: none; cursor: pointer; color: var(--vscode-foreground); opacity: 0.6; padding: 4px;
                }
                .action-btn:hover { opacity: 1; }

                /* Dragging styles */
                .model-item.dragging { opacity: 0.5; border: 1px dashed var(--vscode-focusBorder); }
                
                /* Available list specific */
                #available-list .model-item { cursor: default; }
                #available-list .model-item .action-btn { color: var(--vscode-gitDecoration-addedResourceForeground); }
                
                /* Selected list specific */
                #selected-list .action-btn { color: var(--vscode-gitDecoration-deletedResourceForeground); }

                .search-box {
                    width: 100%;
                    padding: 6px;
                    background: var(--vscode-input-background);
                    color: var(--vscode-input-foreground);
                    border: 1px solid var(--vscode-input-border);
                    margin-bottom: 10px;
                    box-sizing: border-box;
                }
            </style>
        </head>
        <body>
            <div class="section">
                <h3>Selected (Drag to Reorder)</h3>
                <ul id="selected-list" class="model-list"></ul>
            </div>

            <div class="section">
                <h3>Available Models</h3>
                <input type="text" id="search" class="search-box" placeholder="Search models...">
                <ul id="available-list" class="model-list"></ul>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let allModels = [];
                let selectedModels = [];

                // --- Drag and Drop Logic ---
                let draggedItem = null;
                const selectedList = document.getElementById('selected-list');

                selectedList.addEventListener('dragstart', (e) => {
                    draggedItem = e.target.closest('li');
                    e.target.style.opacity = '0.5';
                });

                selectedList.addEventListener('dragend', (e) => {
                    e.target.style.opacity = '';
                    draggedItem = null;
                    saveOrder();
                });

                selectedList.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    const afterElement = getDragAfterElement(selectedList, e.clientY);
                    const current = draggedItem;
                    if (afterElement == null) {
                        selectedList.appendChild(current);
                    } else {
                        selectedList.insertBefore(current, afterElement);
                    }
                });

                function getDragAfterElement(container, y) {
                    const draggableElements = [...container.querySelectorAll('.model-item:not(.dragging)')];
                    return draggableElements.reduce((closest, child) => {
                        const box = child.getBoundingClientRect();
                        const offset = y - box.top - box.height / 2;
                        if (offset < 0 && offset > closest.offset) {
                            return { offset: offset, element: child };
                        } else {
                            return closest;
                        }
                    }, { offset: Number.NEGATIVE_INFINITY }).element;
                }

                // --- Rendering ---

                function render() {
                    const selContainer = document.getElementById('selected-list');
                    selContainer.innerHTML = '';
                    
                    const availContainer = document.getElementById('available-list');
                    availContainer.innerHTML = '';

                    const searchTerm = document.getElementById('search').value.toLowerCase();

                    // Render Selected
                    selectedModels.forEach(m => {
                        const li = createModelElement(m, true);
                        selContainer.appendChild(li);
                    });

                    // Render Available (exclude already selected)
                    const selectedIds = new Set(selectedModels.map(m => m.id));
                    allModels.forEach(m => {
                        if (!selectedIds.has(m.id)) {
                            if (m.name.toLowerCase().includes(searchTerm) || m.provider.toLowerCase().includes(searchTerm)) {
                                const li = createModelElement(m, false);
                                availContainer.appendChild(li);
                            }
                        }
                    });
                }

                function createModelElement(model, isSelected) {
                    const li = document.createElement('li');
                    li.className = 'model-item';
                    if (isSelected) li.draggable = true;
                    li.dataset.id = model.id;

                    const html = \`
                        <div class="model-info">
                            <span class="model-name">
                                <span class="model-provider">\${model.provider}</span>
                                \${model.name}
                            </span>
                            <span class="model-price">In: \$\${model.inputPrice} | Out: \$\${model.outputPrice}</span>
                        </div>
                        <button class="action-btn">\${isSelected ? '✕' : '＋'}</button>
                    \`;
                    li.innerHTML = html;

                    li.querySelector('.action-btn').onclick = () => {
                        if (isSelected) {
                            // Remove
                            selectedModels = selectedModels.filter(m => m.id !== model.id);
                        } else {
                            // Add
                            selectedModels.push(model);
                        }
                        render();
                        saveOrder();
                    };

                    return li;
                }

                function saveOrder() {
                    // Read current order from DOM
                    const ids = [...document.querySelectorAll('#selected-list .model-item')].map(el => el.dataset.id);
                    // Also update local selectedModels array to match new order
                    const newOrder = [];
                    ids.forEach(id => {
                        const m = selectedModels.find(x => x.id === id) || allModels.find(x => x.id === id);
                        if(m) newOrder.push(m);
                    });
                    selectedModels = newOrder;

                    vscode.postMessage({
                        type: 'updateOrder',
                        value: ids
                    });
                }

                // --- Init ---
                window.addEventListener('message', event => {
                    const message = event.data;
                    switch (message.type) {
                        case 'state':
                            allModels = message.allModels;
                            selectedModels = message.selected;
                            render();
                            break;
                    }
                });

                document.getElementById('search').addEventListener('input', render);

                // Tell extension we are ready
                vscode.postMessage({ type: 'webviewLoaded' });
            </script>
        </body>
        </html>`;
    }
}

