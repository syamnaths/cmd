export class FileSystem {
    constructor() {
        this.root = new Directory('root', null);
        this.currentDirectory = this.root;
        this.home = null;
        this.initialize();
    }

    initialize() {
        // Create /home/user structure
        const home = this.root.createDirectory('home');
        this.home = home.createDirectory('user');
        this.currentDirectory = this.home;

        // Add some initial files
        this.home.createFile('welcome.txt', 'Welcome to CMD Master! Try the lessons on the left.');
        this.home.createFile('notes.txt', 'Command line is powerful.');
    }

    resolvePath(path) {
        if (path === '/') return this.root;
        if (path === '~') return this.home;

        let startNode = path.startsWith('/') ? this.root : this.currentDirectory;
        let parts = path.split('/').filter(p => p.length > 0);

        // Handle absolute paths starting with /
        if (path.startsWith('/')) {
            parts = path.substring(1).split('/').filter(p => p.length > 0);
        }

        let current = startNode;

        for (const part of parts) {
            if (part === '.') continue;
            if (part === '..') {
                if (current.parent) current = current.parent;
                continue;
            }

            if (current instanceof Directory) {
                const next = current.getChild(part);
                if (!next) return null;
                current = next;
            } else {
                return null; // Cannot traverse through a file
            }
        }
        return current;
    }

    getAbsolutePath(node) {
        const path = [];
        let current = node;
        while (current && current.parent) {
            path.unshift(current.name);
            current = current.parent;
        }
        return '/' + path.join('/');
    }
}

export class Node {
    constructor(name, parent) {
        this.name = name;
        this.parent = parent;
        this.createdAt = new Date();
    }
}

export class File extends Node {
    constructor(name, parent, content = '') {
        super(name, parent);
        this.content = content;
        this.type = 'file';
    }
}

export class Directory extends Node {
    constructor(name, parent) {
        super(name, parent);
        this.children = {};
        this.type = 'directory';
    }

    createDirectory(name) {
        if (this.children[name]) return null;
        const newDir = new Directory(name, this);
        this.children[name] = newDir;
        return newDir;
    }

    createFile(name, content = '') {
        if (this.children[name]) return null;
        const newFile = new File(name, this, content);
        this.children[name] = newFile;
        return newFile;
    }

    getChild(name) {
        return this.children[name];
    }

    listChildren() {
        return Object.values(this.children);
    }

    remove(name) {
        if (this.children[name]) {
            delete this.children[name];
            return true;
        }
        return false;
    }
}
