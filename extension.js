const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

function activate(context) {
    const diagnostics = vscode.languages.createDiagnosticCollection('kokos');
    context.subscriptions.push(diagnostics);

    function checkKokos(doc) {
        if (doc.languageId === 'kokos') {
            const errors = [];
            const fullText = doc.getText();
            const lines = fullText.split('\n');
            const hasMathHeader = fullText.includes('matematika in kokos') || fullText.includes('maths in kokos');

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();

                // 1. Перевірка типу path
                if (line === 'kokos.type = path') {
                    const prevline = lines[i - 1] ? lines[i - 1].trim() : '';
                    const nextline = lines[i + 1] ? lines[i + 1].trim() : '';

                    if (!prevline.includes('"')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, 'Expected a string before "kokos.type = path"', vscode.DiagnosticSeverity.Error));
                    }

                    if (!nextline.includes('.path =')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, 'Missed the 3rd line of .path = "..."', vscode.DiagnosticSeverity.Error));
                    }
                }

                // 2. Перевірка функцій kokos.function -> kokoskok
                if (line.startsWith('kokos.function ')) {
                    if (!fullText.includes('kokoskok')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, 'Function must end with "kokoskok"', vscode.DiagnosticSeverity.Error));
                    }
                }

                // 3. Перевірка циклів kokos.loop -> kokoskok
                if (line.startsWith('kokos.loop ')) {
                    if (!fullText.includes('kokoskok')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, 'Loop must end with "kokoskok"', vscode.DiagnosticSeverity.Error));
                    }
                }

                // 4. Перевірка списків kokos.type = list
                if (line === 'kokos.type = list') {
                    const prevline = lines[i - 1] ? lines[i - 1].trim() : '';
                    if (!prevline.includes('[') || !prevline.includes(']')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, 'List value must be inside [ ... ]', vscode.DiagnosticSeverity.Error));
                    }
                }

                // 5. Перевірка 3D-об'єктів kokos.type = object (.obj + існування файлу)
                if (line === 'kokos.type = object') {
                    const prevline = lines[i - 1] ? lines[i - 1].trim() : '';
                    const nextline = lines[i + 1] ? lines[i + 1].trim() : '';

                    if (!prevline.includes('"')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, 'Object name must be a string "..."', vscode.DiagnosticSeverity.Error));
                    }

                    if (!nextline.includes('.path =') || !nextline.includes('.obj')) {
                        const range = new vscode.Range(i, 0, i, lines[i].length);
                        errors.push(new vscode.Diagnostic(range, '3rd line must be .path = "file.obj"', vscode.DiagnosticSeverity.Error));
                    } else {
                        const match = nextline.match(/\.path\s*=\s*"(.+?)"/);
                        if (match) {
                            const filePath = path.join(path.dirname(doc.uri.fsPath), match[1]);
                            if (!fs.existsSync(filePath)) {
                                const range = new vscode.Range(i + 1, 0, i + 1, lines[i + 1].length);
                                errors.push(new vscode.Diagnostic(range, `3D file "${match[1]}" not found on disk`, vscode.DiagnosticSeverity.Error));
                            }
                        }
                    }
                }
                // 7. Перевірка властивостей kokos.type = property (ВЕЛИКІ_ЛІТЕРИ)
if (line === 'kokos.type = property') {
    const prevline = lines[i - 1] ? lines[i - 1].trim() : '';
    const varMatch = prevline.match(/^kokos\s+([A-Z0-9_]+)\s*=/);
    if (!varMatch) {
        const range = new vscode.Range(i - 1, 0, i - 1, prevline.length);
        errors.push(new vscode.Diagnostic(range, 'Property name must be UPPERCASE (e.g. GUN_FIRERATE)', vscode.DiagnosticSeverity.Error));
    }
}

                // 6. Перевірка математики без заголовка
                if ((line.includes('+') || line.includes('*')) && !hasMathHeader && !line.startsWith('kokos.function')) {
                    const range = new vscode.Range(i, 0, i, lines[i].length);
                    errors.push(new vscode.Diagnostic(range, 'Add "matematika in kokos" or "maths in kokos" at the top', vscode.DiagnosticSeverity.Error));
                }
            }
            diagnostics.set(doc.uri, errors);
        }
    }

    vscode.workspace.onDidChangeTextDocument(e => checkKokos(e.document), null, context.subscriptions);
    vscode.workspace.onDidOpenTextDocument(checkKokos, null, context.subscriptions);
    if (vscode.window.activeTextEditor) checkKokos(vscode.window.activeTextEditor.document);
}

module.exports = { activate };