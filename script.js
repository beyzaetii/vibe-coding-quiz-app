// Quiz questions data
const quizQuestions = [
    {
        question: "Türkiye'nin başkenti neresidir?",
        options: ["İstanbul", "Ankara", "İzmir", "Bursa"],
        correct: 1
    },
    {
        question: "Dünyanın en yüksek dağı hangisidir?",
        options: ["K2", "Everest", "Kangchenjunga", "Lhotse"],
        correct: 1
    },
    {
        question: "Hangi gezegen Güneş'e en yakın gezegendir?",
        options: ["Venüs", "Merkür", "Mars", "Dünya"],
        correct: 1
    },
    {
        question: "Hangi element periyodik tabloda 'Au' sembolü ile gösterilir?",
        options: ["Gümüş", "Altın", "Alüminyum", "Argon"],
        correct: 1
    },
    {
        question: "Hangi renk kırmızı ve mavinin karışımıdır?",
        options: ["Yeşil", "Turuncu", "Mor", "Sarı"],
        correct: 2
    },
    {
        question: "Hangi okyanus dünyanın en büyük okyanusudur?",
        options: ["Atlantik Okyanusu", "Hint Okyanusu", "Pasifik Okyanusu", "Arktik Okyanusu"],
        correct: 2
    },
    {
        question: "Hangi yazar 'Suç ve Ceza' adlı eserin yazarıdır?",
        options: ["Tolstoy", "Dostoyevski", "Çehov", "Gogol"],
        correct: 1
    }
];

// Quiz state
let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let playerName = "";
let timeoutId = null;
let isProcessingAnswer = false;

// DOM elements
const nameContainer = document.getElementById('nameContainer');
const nameInput = document.getElementById('playerName');
const startButton = document.getElementById('startButton');
const quizContainer = document.getElementById('quizContainer');
const resultContainer = document.getElementById('resultContainer');
const questionText = document.getElementById('questionText');
const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const optionsSection = document.getElementById('optionsSection');
const nextButton = document.getElementById('nextButton');
const finalScore = document.getElementById('finalScore');
const scorePercentage = document.getElementById('scorePercentage');
const playerNameDisplay = document.getElementById('playerNameDisplay');
const scoreMessage = document.getElementById('scoreMessage');
const restartButton = document.getElementById('restartButton');

// Start quiz with name
function startQuiz() {
    const name = nameInput.value.trim();
    if (name === "") {
        alert("Lütfen adınızı girin!");
        return;
    }
    
    playerName = name;
    nameContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    totalQuestions.textContent = quizQuestions.length;
    loadQuestion();
}

// Initialize quiz
function initQuiz() {
    // Show name input screen first
    nameContainer.style.display = 'block';
}

// Load question
function loadQuestion() {
    // Clear any pending timeouts
    if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
    }
    
    isProcessingAnswer = false;
    const question = quizQuestions[currentQuestion];
    questionText.textContent = question.question;
    questionNumber.textContent = currentQuestion + 1;
    
    // Clear previous options
    optionsSection.innerHTML = '';
    selectedOption = null;
    nextButton.disabled = true;
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.className = 'option';
        optionButton.textContent = option;
        optionButton.addEventListener('click', () => selectOption(index, optionButton));
        optionsSection.appendChild(optionButton);
    });
}

// Select option
function selectOption(index, buttonElement) {
    // Remove previous selection
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => {
        opt.classList.remove('selected');
        opt.disabled = false;
    });
    
    // Mark selected option
    selectedOption = index;
    buttonElement.classList.add('selected');
    nextButton.disabled = false;
}

// Get score message based on percentage
function getScoreMessage(percentage) {
    let message = "";
    let className = "";
    
    if (percentage >= 85) {
        message = "Harika iş çıkardın! 🎉";
        className = "excellent";
    } else if (percentage >= 70) {
        message = "Çok iyi gittin! 👏";
        className = "good";
    } else if (percentage >= 50) {
        message = "İyi bir denemeydi! 👍";
        className = "average";
    } else {
        message = "Üzülme, tekrar deneyebilirsin! 💪";
        className = "poor";
    }
    
    return { message, className };
}

// Show result
function showResult() {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    const { message, className } = getScoreMessage(percentage);
    
    playerNameDisplay.textContent = `${playerName},`;
    finalScore.textContent = `${score} / ${quizQuestions.length}`;
    scorePercentage.textContent = `${percentage}%`;
    scoreMessage.textContent = message;
    scoreMessage.className = `score-message ${className}`;
    
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
}

// Next question
function nextQuestion() {
    // Prevent multiple clicks or automatic progression
    if (selectedOption === null || isProcessingAnswer) return;
    
    isProcessingAnswer = true;
    const question = quizQuestions[currentQuestion];
    
    // Disable all options and next button
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => opt.disabled = true);
    nextButton.disabled = true;
    
    // Highlight correct/incorrect
    allOptions.forEach((opt, index) => {
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === selectedOption && index !== question.correct) {
            opt.classList.add('incorrect');
        }
    });
    
    // Check if answer is correct
    if (selectedOption === question.correct) {
        score++;
    }
    
    // Wait a moment to show the result, then move to next question
    timeoutId = setTimeout(() => {
        currentQuestion++;
        
        if (currentQuestion < quizQuestions.length) {
            loadQuestion();
        } else {
            showResult();
        }
        timeoutId = null;
    }, 1000);
}

// Restart quiz
function restartQuiz() {
    // Clear any pending timeouts
    if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
    }
    
    currentQuestion = 0;
    score = 0;
    selectedOption = null;
    isProcessingAnswer = false;
    nameInput.value = "";
    playerName = "";
    resultContainer.style.display = 'none';
    nameContainer.style.display = 'block';
}

// Event listeners
startButton.addEventListener('click', startQuiz);
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startQuiz();
    }
});
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', restartQuiz);

// Initialize quiz when page loads
initQuiz();

