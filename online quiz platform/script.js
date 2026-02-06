const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Tool Multi Language"],
        correct: 0
    },
    {
        question: "Which language is used for the logic of the page?",
        options: ["CSS", "JavaScript", "HTML"],
        correct: 1
    },
    {
        question: "Which color did we use for the Qubit Platform?",
        options: ["Red", "Electric Violet", "Black"],
        correct: 1
    }
];

let currentIdx = 0;
let score = 0;

// UI Elements
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const optionContainer = document.getElementById('option-container');
const progressBar = document.getElementById('progress-bar');
const questionText = document.getElementById('question-text');

// Start Quiz
startBtn.addEventListener('click', () => {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    showQuestion();
});

function showQuestion() {
    const q = questions[currentIdx];
    questionText.innerText = q.question;
    
    // Update Progress Bar
    const progress = ((currentIdx + 1) / questions.length) * 100;
  

    optionContainer.innerHTML = '';
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.classList.add('option-btn');
        btn.addEventListener('click', () => checkAnswer(i, btn)); // Use Event Listener
        optionContainer.appendChild(btn);
    });
}

function checkAnswer(idx, btn) {
    const correctIdx = questions[currentIdx].correct;
    const allBtns = document.querySelectorAll('.option-btn');
    
    // Disable all buttons after selection
    allBtns.forEach(b => b.disabled = true); 

    if (idx === correctIdx) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        allBtns[correctIdx].classList.add('correct'); // Show correct answer
    }
    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    currentIdx++;
    if (currentIdx < questions.length) {
        showQuestion();
        nextBtn.classList.add('hidden');
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById('quiz-screen').classList.add('hidden');
    const resultScreen = document.getElementById('result-screen');
    resultScreen.classList.remove('hidden');
    
    document.getElementById('result-message').innerText = score > (questions.length / 2) 
        ? "Excellent work! 🚀" 
        : "Keep practicing! 😊";
}