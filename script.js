class QuizApp {
    constructor() {
        this.questions = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correct: 0
            },
            {
                question: "Which language is used for styling web pages?",
                options: ["HTML", "JavaScript", "CSS", "Python"],
                correct: 2
            },
            {
                question: "What is JavaScript primarily used for?",
                options: [
                    "Styling web pages",
                    "Adding interactivity",
                    "Creating database tables",
                    "Server configuration"
                ],
                correct: 1
            },
            {
                question: "Which symbol is used for comments in JavaScript?",
                options: ["//", "<!-- -->", "##", "%%"],
                correct: 0
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 2
            }
        ];

        this.index = 0;
        this.score = 0;
        this.time = 60;
        this.timer = null;
        this.answers = Array(this.questions.length).fill(null);

        this.getElements();
        this.bindEvents();
    }

    getElements() {
        this.screens = {
            start: document.getElementById("screen-start"),
            quiz: document.getElementById("screen-quiz"),
            results: document.getElementById("screen-results")
        };

        this.btnStart = document.getElementById("btn-start");
        this.btnNext = document.getElementById("btn-next");
        this.btnRestart = document.getElementById("btn-restart");
        this.btnReview = document.getElementById("btn-review");

        this.questionText = document.getElementById("question-text");
        this.optionsBox = document.getElementById("options-box");
        this.questionCount = document.getElementById("question-count");
        this.timerBox = document.getElementById("timer");
        this.progressFill = document.getElementById("progress-fill");

        this.finalScore = document.getElementById("final-score");
        this.scoreMessage = document.getElementById("score-message");
        this.correctCount = document.getElementById("correct-count");
        this.wrongCount = document.getElementById("wrong-count");
        this.timeTaken = document.getElementById("time-taken");
    }

    bindEvents() {
        this.btnStart.onclick = () => this.startQuiz();
        this.btnNext.onclick = () => this.next();
        this.btnRestart.onclick = () => this.startQuiz();
        this.btnReview.onclick = () => alert("Review coming soon!");
    }

    show(screen) {
        Object.values(this.screens).forEach(s => s.classList.remove("visible"));
        this.screens[screen].classList.add("visible");
    }

    startQuiz() {
        this.index = 0;
        this.score = 0;
        this.time = 60;
        this.answers.fill(null);

        this.show("quiz");

        this.startTimer();
        this.loadQuestion();
    }

    startTimer() {
        clearInterval(this.timer);

        this.timerBox.textContent = this.time + "s";

        this.timer = setInterval(() => {
            this.time--;
            this.timerBox.textContent = this.time + "s";

            if (this.time <= 0) this.finish();
        }, 1000);
    }

    loadQuestion() {
        const q = this.questions[this.index];

        this.questionText.textContent = q.question;

        this.questionCount.textContent = `${this.index + 1}/${this.questions.length}`;

        this.progressFill.style.width =
            ((this.index + 1) / this.questions.length) * 100 + "%";

        this.optionsBox.innerHTML = "";
        q.options.forEach((text, i) => {
            const opt = document.createElement("div");
            opt.className = "option";
            opt.textContent = text;

            if (this.answers[this.index] === i) opt.classList.add("selected");

            opt.onclick = () => this.select(i);

            this.optionsBox.appendChild(opt);
        });

        this.btnNext.disabled = this.answers[this.index] === null;
        this.btnNext.textContent =
            this.index === this.questions.length - 1 ? "Finish" : "Next";
    }

    select(i) {
        this.answers[this.index] = i;

        [...this.optionsBox.children].forEach((opt, idx) => {
            opt.classList.toggle("selected", idx === i);
        });

        this.btnNext.disabled = false;
    }

    next() {
        if (this.index < this.questions.length - 1) {
            this.index++;
            this.loadQuestion();
        } else {
            this.finish();
        }
    }

    finish() {
        clearInterval(this.timer);

        this.score = this.answers.reduce((acc, ans, i) =>
            acc + (ans === this.questions[i].correct ? 1 : 0), 0
        );

        this.show("results");

        this.finalScore.textContent = this.score;
        this.correctCount.textContent = this.score;
        this.wrongCount.textContent = this.questions.length - this.score;
        this.timeTaken.textContent = (60 - this.time) + "s";

        if (this.score === this.questions.length) {
            this.scoreMessage.textContent = "Perfect! You're a Pro!";
        } else if (this.score >= this.questions.length * 0.7) {
            this.scoreMessage.textContent = "Great Job!";
        } else if (this.score >= 3) {
            this.scoreMessage.textContent = "Nice effort!";
        } else {
            this.scoreMessage.textContent = "Keep practicing!";
        }
    }
}

new QuizApp();
