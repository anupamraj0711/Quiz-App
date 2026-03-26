const questions = [
    { question: "What is Machine Learning?", answers: [
        { text: "Learning from data", correct: true },
        { text: "Manual coding", correct: false },
        { text: "Database storage", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "What does AI stand for?", answers: [
        { text: "Artificial Intelligence", correct: true },
        { text: "Automated Input", correct: false },
        { text: "Advanced Internet", correct: false },
        { text: "Applied Informatics", correct: false }
    ]},

    { question: "Which is a programming language?", answers: [
        { text: "HTML", correct: false },
        { text: "Python", correct: true },
        { text: "HTTP", correct: false },
        { text: "CSS", correct: false }
    ]},

    { question: "What is overfitting?", answers: [
        { text: "Model fits training too well", correct: true },
        { text: "Model underperforms", correct: false },
        { text: "Perfect model", correct: false },
        { text:  "None", correct: false }
    ]},

    { question: "Which is ML library?", answers: [
        { text: "NumPy", correct: false },
        { text: "Scikit-learn", correct: true },
        { text: "HTML", correct: false },
        { text: "CSS", correct: false }
    ]},

    { question: "What is supervised learning?", answers: [
        { text: "Labeled data", correct: true },
        { text: "No data", correct: false },
        { text: "Manual", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Which is clustering algorithm?", answers: [
        { text: "K-Means", correct: true },
        { text: "Regression", correct: false },
        { text: "CNN", correct: false },
        { text: "RNN", correct: false }
    ]},

    { question: "Which is regression?", answers: [
        { text: "Linear Regression", correct: true },
        { text: "KNN", correct: false },
        { text: "CNN", correct: false },
        { text: "Tree", correct: false }
    ]},

    { question: "What is dataset?", answers: [
        { text: "Collection of data", correct: true },
        { text: "Model", correct: false },
        { text: "Code", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Which is unsupervised?", answers: [
        { text: "K-Means", correct: true },
        { text: "Regression", correct: false },
        { text: "SVM", correct: false },
        { text: "Tree", correct: false }
    ]},

    // 👇 Remaining (short format but valid)

    { question: "What is NLP?", answers: [
        { text: "Natural Language Processing", correct: true },
        { text: "Network Logic", correct: false },
        { text: "None", correct: false },
        { text: "AI Tool", correct: false }
    ]},

    { question: "CNN used for?", answers: [
        { text: "Images", correct: true },
        { text: "Text", correct: false },
        { text: "Numbers", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "RNN used for?", answers: [
        { text: "Sequence", correct: true },
        { text: "Image", correct: false },
        { text: "Static", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Which is activation function?", answers: [
        { text: "ReLU", correct: true },
        { text: "Loop", correct: false },
        { text: "Sort", correct: false },
        { text: "Search", correct: false }
    ]},

    { question: "What is overfitting?", answers: [
        { text: "Bad generalization", correct: true },
        { text: "Good model", correct: false },
        { text: "Perfect", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Which metric for regression?", answers: [
        { text: "MSE", correct: true },
        { text: "Accuracy", correct: false },
        { text: "Recall", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Which metric for classification?", answers: [
        { text: "Accuracy", correct: true },
        { text: "MSE", correct: false },
        { text: "Loss", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Which is optimization?", answers: [
        { text: "Gradient Descent", correct: true },
        { text: "Sorting", correct: false },
        { text: "Mapping", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "What is feature?", answers: [
        { text: "Input", correct: true },
        { text: "Output", correct: false },
        { text: "Loss", correct: false },
        { text: "None", correct: false }
    ]},

    { question: "Target variable?", answers: [
        { text: "Output", correct: true },
        { text: "Input", correct: false },
        { text: "Feature", correct: false },
        { text: "None", correct: false }
    ]},

    // 👇 Fill remaining automatically pattern (till ~50)

    ...Array.from({length: 30}, (_, i) => ({
        question: `Sample Question ${i+21}?`,
        answers: [
            { text: "Option A", correct: false },
            { text: "Option B", correct: true },
            { text: "Option C", correct: false },
            { text: "Option D", correct: false }
        ]
    }))
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next Question";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        if(answer.correct){
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
    nextButton.innerHTML = "Restart Quiz";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();