// Quiz Data
const quizData = [
    {
        question: "What is 2 + 2?",
        options: ["2", "4", "6"],
        correct: "4"
    },
    {
        question: "Capital of Kenya?",
        options: ["Nairobi", "Mombasa", "Kisumu"],
        correct: "Nairobi"
    },
    {
        question: "Which language runs in the browser?",
        options: ["Python", "Java", "JavaScript"],
        correct: "JavaScript"
    }
];

// State
let currentQuestion = 0;
let score = 0;

// DOM Elements
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

// Load Question
function loadQuestion() {
    const q = quizData[currentQuestion];

    questionEl.textContent = q.question;
    answersEl.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");

        btn.textContent = option;
        btn.className =
            "bg-gray-200 hover:bg-blue-400 hover:text-white px-4 py-2 rounded transition";

        btn.addEventListener("click", () => {
            // check answer
            if (option === q.correct) {
                score++;
            }

            // move to next
            nextQuestion();
        });

        answersEl.appendChild(btn);
    });
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        alert(`Quiz finished! Your score: ${score}/${quizData.length}`);
    }
}

// Next Button Event
nextBtn.addEventListener("click", nextQuestion);

// Start Quiz
loadQuestion();



