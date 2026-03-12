const welcomeQuiz = document.querySelector('.welcome-quiz');
const btn_start = document.querySelector('.start-button');
const questionSection = document.querySelector('.question-section');
const finishSection = document.querySelector('.finish-quiz');
const currentQuestionElement = document.querySelector('.current-question');
const totalQuestionsElement = document.querySelector('.total-questions');
const currentScoreElement = document.querySelector('.current-score');
const finalScoreElement = document.querySelector('.final-score-number');
const finalMessageElement = document.querySelector('.final-message');
const restartButton = document.querySelector('.restart-button');
const progressBar = document.querySelector('.progress-bar');
let currentQuestionIndex = 0;
let score = 0;

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

btn_start.addEventListener('click', startQuiz);

function startQuiz() {
    welcomeQuiz.classList.remove('active');
    questionSection.classList.add('active');
    loadQuestion();
    updateProgressBar();
}

function loadQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    document.querySelector('.question').textContent = currentQuestion.question;
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    totalQuestionsElement.textContent = quizQuestions.length;
    currentScoreElement.textContent = score;

    const answersContainer = document.querySelector('.answers-container');
    answersContainer.innerHTML = '';

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('answer-button');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answersContainer.appendChild(button);
    });

}

function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct;

    if (correct) {
        score++;
    }

    Array.from(document.querySelectorAll('.answer-button')).forEach(button => {
        button.disabled = true;
        if (button.dataset.correct) {
            button.classList.add('correct');
        } else {
            button.classList.add('incorrect');
        }
    });

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1000);
    updateProgressBar();

}
restartButton.addEventListener('click', resetQuiz);

function updateProgressBar() {
    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showResults() {
    questionSection.classList.remove('active');
    finishSection.classList.add('active');
    finalScoreElement.textContent = score;
    if (score === quizQuestions.length) {
        finalMessageElement.textContent = "Excellent! You're a quiz master!";
    } else if (score >= quizQuestions.length / 2) {
        finalMessageElement.textContent = "Good job! Keep learning!";
    } else {
        finalMessageElement.textContent = "Don't worry! Try again to improve your score!";
    }
}

function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    finishSection.classList.remove('active');
    welcomeQuiz.classList.add('active');
    progressBar.style.width = '0%';
}

