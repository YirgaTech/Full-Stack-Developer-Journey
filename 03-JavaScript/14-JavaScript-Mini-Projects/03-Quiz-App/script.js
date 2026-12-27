const questions = [
    {
        question: "Which keyword declares a variable that can be reassigned?",
        answers: ["const", "let", "static", "final"],
        correct: "let"
    },
    {
        question: "Which method adds an element to the end of an array?",
        answers: ["shift()", "pop()", "push()", "slice()"],
        correct: "push()"
    },
    {
        question: "Which symbol is used for strict equality?",
        answers: ["=", "==", "===", "!="],
        correct: "==="
    },
    {
        question: "Which method converts JSON text into a JavaScript object?",
        answers: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        correct: "JSON.parse()"
    },
    {
        question: "Which event occurs when a user clicks an element?",
        answers: ["change", "submit", "click", "load"],
        correct: "click"
    }
];

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const progress = document.getElementById("progress");

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const finalScore = document.getElementById("final-score");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionElement.textContent = current.question;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersContainer.replaceChildren();

    feedback.textContent = "";
    nextButton.disabled = true;

    current.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            checkAnswer(button, answer);
        });

        answersContainer.appendChild(button);
    });
}

function checkAnswer(selectedButton, selectedAnswer) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;
    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;

        feedback.textContent = "Correct answer! 🎉";
        feedback.style.color = "#22c55e";
    } else {
        selectedButton.classList.add("wrong");

        feedback.textContent =
            `Incorrect! Correct answer: ${correctAnswer}`;

        feedback.style.color = "#ef4444";
    }

    scoreDisplay.textContent = `Score: ${score}`;

    nextButton.disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    finalScore.textContent =
        `Your score: ${score} / ${questions.length}`;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        message.textContent = "Excellent! Perfect score!";
    } else if (percentage >= 60) {
        message.textContent = "Great job! Keep practicing!";
    } else {
        message.textContent = "Keep learning. You can improve!";
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    result.classList.add("hidden");
    quiz.classList.remove("hidden");

    showQuestion();
}

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);

showQuestion();