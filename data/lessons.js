export const lessons = [
    {
        id: 'intro-1',
        title: 'Introduction',
        description: 'Welcome to the command line! The terminal is a text-based interface for interacting with your computer. Let\'s start with the basics.',
        task: 'Type `echo "Hello World"` to print text to the screen.',
        hint: 'Type exactly: echo "Hello World" and press Enter.',
        check: (cmd, args, output) => cmd === 'echo' && args.join(' ').includes('Hello World')
    },
    {
        id: 'ls-1',
        title: 'Listing Files',
        description: 'The `ls` command stands for "list". It shows you the files and directories in your current location.',
        task: 'Type `ls` to see what is in your current directory.',
        hint: 'Just type `ls` and press Enter.',
        check: (cmd, args, output) => cmd === 'ls'
    },
    {
        id: 'pwd-1',
        title: 'Current Path',
        description: '`pwd` stands for "print working directory". It tells you exactly where you are in the file system.',
        task: 'Run the `pwd` command.',
        hint: 'Type `pwd` and press Enter.',
        check: (cmd, args, output) => cmd === 'pwd'
    },
    {
        id: 'touch-1',
        title: 'Creating Files',
        description: 'You can create empty files using the `touch` command.',
        task: 'Create a new file named `my_file.txt`.',
        hint: 'Type `touch my_file.txt`.',
        check: (cmd, args, output, fileSystem) => {
            return cmd === 'touch' && fileSystem.currentDirectory.getChild('my_file.txt');
        }
    },
    {
        id: 'mkdir-1',
        title: 'Creating Directories',
        description: '`mkdir` stands for "make directory". It creates a new folder.',
        task: 'Create a directory named `projects`.',
        hint: 'Type `mkdir projects`.',
        check: (cmd, args, output, fileSystem) => {
            return cmd === 'mkdir' && fileSystem.currentDirectory.getChild('projects');
        }
    },
    {
        id: 'cd-1',
        title: 'Changing Directories',
        description: '`cd` stands for "change directory". You use it to navigate between folders.',
        task: 'Move into the `projects` directory you just created.',
        hint: 'Type `cd projects`.',
        check: (cmd, args, output, fileSystem) => {
            return cmd === 'cd' && fileSystem.currentDirectory.name === 'projects';
        }
    },
    {
        id: 'cd-2',
        title: 'Going Back',
        description: 'To go back to the parent directory, you can use `..`.',
        task: 'Go back to the previous directory.',
        hint: 'Type `cd ..`.',
        check: (cmd, args, output, fileSystem) => {
            return cmd === 'cd' && fileSystem.currentDirectory.name === 'user';
        }
    },
    {
        id: 'clear-1',
        title: 'Cleaning Up',
        description: 'If your screen gets too cluttered, you can clear it.',
        task: 'Run the `clear` command.',
        hint: 'Type `clear`.',
        check: (cmd, args, output) => cmd === 'clear'
    }
];
