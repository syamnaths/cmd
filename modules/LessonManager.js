export class LessonManager {
    constructor(lessons, terminal) {
        this.lessons = lessons;
        this.terminal = terminal;
        this.currentLessonIndex = 0;

        this.elements = {
            list: document.getElementById('lessons-list'),
            title: document.getElementById('lesson-title'),
            description: document.getElementById('lesson-description'),
            task: document.getElementById('lesson-task'),
            hintBox: document.getElementById('lesson-hint-box'),
            hint: document.getElementById('lesson-hint'),
            progressBar: document.getElementById('total-progress')
        };

        this.init();
    }

    init() {
        this.renderLessonList();
        this.loadLesson(0);
    }

    renderLessonList() {
        this.elements.list.innerHTML = '';
        this.lessons.forEach((lesson, index) => {
            const item = document.createElement('div');
            item.className = `lesson-item ${index === this.currentLessonIndex ? 'active' : ''}`;
            item.innerHTML = `
                <div class="lesson-header">
                    <span class="status-icon">${index < this.currentLessonIndex ? '✓' : '○'}</span>
                    <span>${index + 1}. ${lesson.title}</span>
                </div>
            `;
            item.addEventListener('click', () => this.loadLesson(index));
            this.elements.list.appendChild(item);
        });
        this.updateProgress();
    }

    loadLesson(index) {
        this.currentLessonIndex = index;
        const lesson = this.lessons[index];

        this.elements.title.textContent = lesson.title;
        this.elements.description.textContent = lesson.description;
        this.elements.task.textContent = lesson.task;
        this.elements.hint.textContent = lesson.hint;
        this.elements.hintBox.classList.add('hidden');

        // Update active state in list
        const items = this.elements.list.children;
        for (let i = 0; i < items.length; i++) {
            items[i].classList.toggle('active', i === index);
        }

        // Show hint after 10 seconds if not completed
        if (this.hintTimeout) clearTimeout(this.hintTimeout);
        this.hintTimeout = setTimeout(() => {
            this.elements.hintBox.classList.remove('hidden');
        }, 10000);
    }

    checkLesson(cmd, args, output) {
        const lesson = this.lessons[this.currentLessonIndex];

        // Pass fileSystem to check function if needed
        const success = lesson.check(cmd, args, output, this.terminal.fs);

        if (success) {
            this.terminal.print(`<span class="text-success">✓ Lesson Complete!</span>`);
            this.completeLesson();
        }
    }

    completeLesson() {
        // Mark current as complete (visuals handled in render)
        if (this.currentLessonIndex < this.lessons.length - 1) {
            setTimeout(() => {
                this.loadLesson(this.currentLessonIndex + 1);
                this.renderLessonList(); // Re-render to show checkmarks
            }, 1000);
        } else {
            this.terminal.print(`<span class="text-success">★ All lessons completed! You are a command line master! ★</span>`);
            this.renderLessonList();
        }
    }

    updateProgress() {
        const progress = (this.currentLessonIndex / this.lessons.length) * 100;
        this.elements.progressBar.style.width = `${progress}%`;
    }
}
