import { FileSystem } from './modules/FileSystem.js';
import { Terminal } from './modules/Terminal.js';
import { LessonManager } from './modules/LessonManager.js';
import { lessons } from './data/lessons.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Core Systems
    const fileSystem = new FileSystem();
    const terminal = new Terminal(fileSystem);
    const lessonManager = new LessonManager(lessons, terminal);

    // Bind Terminal to Lesson Manager for validation
    terminal.setLessonManager(lessonManager);

    console.log('CMD Master Initialized');
});
