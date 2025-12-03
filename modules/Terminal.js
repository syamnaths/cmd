import { Commands } from './Commands.js';

export class Terminal {
    constructor(fileSystem) {
        this.fs = fileSystem;
        this.commands = new Commands(fileSystem, this);
        this.history = [];
        this.historyIndex = -1;

        this.outputElement = document.getElementById('terminal-output');
        this.inputElement = document.getElementById('cmd-input');
        this.promptElement = document.querySelector('.prompt');
        this.terminalBody = document.getElementById('terminal-body');

        this.lessonManager = null;

        this.initEventListeners();
        this.updatePrompt();
    }

    setLessonManager(manager) {
        this.lessonManager = manager;
    }

    initEventListeners() {
        this.inputElement.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const input = this.inputElement.value.trim();
                this.handleInput(input);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory('up');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory('down');
            }
        });

        // Focus input when clicking anywhere in terminal
        document.querySelector('.terminal-window').addEventListener('click', () => {
            this.inputElement.focus();
        });
    }

    handleInput(input) {
        // Echo command
        const promptText = this.promptElement.textContent;
        this.print(`${promptText} ${input}`);

        this.history.push(input);
        this.historyIndex = this.history.length;
        this.inputElement.value = '';

        if (!input) return;

        const parts = input.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
        const cmdName = parts[0];
        const args = parts.slice(1).map(arg => arg.replace(/"/g, ''));

        const output = this.commands.execute(cmdName, args);

        if (output !== null) {
            this.print(output);
        }

        this.updatePrompt();
        this.scrollToBottom();

        // Notify lesson manager
        if (this.lessonManager) {
            this.lessonManager.checkLesson(cmdName, args, output);
        }
    }

    print(text) {
        const line = document.createElement('div');
        line.className = 'line';
        line.innerHTML = text;
        this.outputElement.appendChild(line);
    }

    clear() {
        this.outputElement.innerHTML = '';
    }

    updatePrompt() {
        const path = this.fs.getAbsolutePath(this.fs.currentDirectory);
        let displayPath = path;
        if (path.startsWith('/home/user')) {
            displayPath = path.replace('/home/user', '~');
        }
        this.promptElement.textContent = `user@cmd-master:${displayPath}$`;
    }

    navigateHistory(direction) {
        if (direction === 'up') {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.inputElement.value = this.history[this.historyIndex];
            }
        } else if (direction === 'down') {
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                this.inputElement.value = this.history[this.historyIndex];
            } else {
                this.historyIndex = this.history.length;
                this.inputElement.value = '';
            }
        }
    }

    scrollToBottom() {
        this.terminalBody.scrollTop = this.terminalBody.scrollHeight;
    }
}
