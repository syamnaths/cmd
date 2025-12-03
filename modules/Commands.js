import { Directory, File } from './FileSystem.js';

export class Commands {
    constructor(fileSystem, terminal) {
        this.fs = fileSystem;
        this.terminal = terminal;

        this.commands = {
            'help': this.help.bind(this),
            'ls': this.ls.bind(this),
            'cd': this.cd.bind(this),
            'pwd': this.pwd.bind(this),
            'mkdir': this.mkdir.bind(this),
            'touch': this.touch.bind(this),
            'echo': this.echo.bind(this),
            'clear': this.clear.bind(this),
            'cat': this.cat.bind(this),
            'rm': this.rm.bind(this),
        };
    }

    execute(cmdName, args) {
        if (this.commands[cmdName]) {
            return this.commands[cmdName](args);
        } else {
            return `<span class="text-error">Command not found: ${cmdName}</span>`;
        }
    }

    help() {
        return `
            Available commands:
            <span class="text-info">ls</span> - List directory contents
            <span class="text-info">cd [dir]</span> - Change directory
            <span class="text-info">pwd</span> - Print working directory
            <span class="text-info">mkdir [name]</span> - Create directory
            <span class="text-info">touch [name]</span> - Create file
            <span class="text-info">cat [file]</span> - Show file content
            <span class="text-info">rm [name]</span> - Remove file or directory
            <span class="text-info">echo [text]</span> - Print text
            <span class="text-info">clear</span> - Clear terminal
        `;
    }

    ls(args) {
        const target = args[0] ? this.fs.resolvePath(args[0]) : this.fs.currentDirectory;

        if (!target) {
            return `<span class="text-error">ls: cannot access '${args[0]}': No such file or directory</span>`;
        }

        if (target instanceof File) {
            return target.name;
        }

        const children = target.listChildren();
        if (children.length === 0) return '';

        return children.map(child => {
            if (child instanceof Directory) {
                return `<span class="text-info">${child.name}/</span>`;
            }
            return child.name;
        }).join('  ');
    }

    cd(args) {
        if (!args[0]) {
            this.fs.currentDirectory = this.fs.home;
            return '';
        }

        const target = this.fs.resolvePath(args[0]);

        if (!target) {
            return `<span class="text-error">cd: ${args[0]}: No such file or directory</span>`;
        }

        if (target instanceof File) {
            return `<span class="text-error">cd: ${args[0]}: Not a directory</span>`;
        }

        this.fs.currentDirectory = target;
        return '';
    }

    pwd() {
        return this.fs.getAbsolutePath(this.fs.currentDirectory);
    }

    mkdir(args) {
        if (!args[0]) return '<span class="text-error">mkdir: missing operand</span>';

        const result = this.fs.currentDirectory.createDirectory(args[0]);
        if (!result) {
            return `<span class="text-error">mkdir: cannot create directory '${args[0]}': File exists</span>`;
        }
        return '';
    }

    touch(args) {
        if (!args[0]) return '<span class="text-error">touch: missing operand</span>';

        const result = this.fs.currentDirectory.createFile(args[0]);
        // touch updates timestamp if exists, but for now we just ignore if exists or create new
        if (!result) {
            // In real touch, it updates timestamp. Here we do nothing if it exists.
            return '';
        }
        return '';
    }

    echo(args) {
        return args.join(' ').replace(/"/g, '');
    }

    clear() {
        this.terminal.clear();
        return null; // Special signal to not print anything
    }

    cat(args) {
        if (!args[0]) return '<span class="text-error">cat: missing operand</span>';

        const target = this.fs.resolvePath(args[0]);

        if (!target) {
            return `<span class="text-error">cat: ${args[0]}: No such file or directory</span>`;
        }

        if (target instanceof Directory) {
            return `<span class="text-error">cat: ${args[0]}: Is a directory</span>`;
        }

        return target.content;
    }

    rm(args) {
        if (!args[0]) return '<span class="text-error">rm: missing operand</span>';

        const success = this.fs.currentDirectory.remove(args[0]);
        if (!success) {
            return `<span class="text-error">rm: cannot remove '${args[0]}': No such file or directory</span>`;
        }
        return '';
    }
}
