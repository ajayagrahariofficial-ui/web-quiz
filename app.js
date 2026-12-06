const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Markup Language",
    ],
    answer: 0,
  },

  {
    question: "Which language is used to style webpages?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: 1,
  },

  {
    question: "Which language makes webpages interactive?",
    options: ["CSS", "HTML", "JavaScript", "SQL"],
    answer: 2,
  },

  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<href>", "<a>", "<url>"],
    answer: 2,
  },

  {
    question: "Which method selects an element by its ID?",
    options: [
      "getElementByClass()",
      "getElementById()",
      "getElementByTag()",
      "selectElement()",
    ],
    answer: 1,
  },
];

const questionNumber = document.getElementById("questionNumber");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const scoreElement = document.getElementById("score");
const percentageElement = document.getElementById("percentage");
const commentElement = document.getElementById("comment");
const restartBtn = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;
let answered = false;

// Display question
function showQuestion() {
  answered = false;

  feedback.textContent = "";
  optionsContainer.innerHTML = "";

  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  questionElement.textContent = questions[currentQuestion].question;

  questions[currentQuestion].options.forEach((option, index) => {
    const button = document.createElement("button");

    button.textContent = option;
    button.classList.add("option-btn");

    button.addEventListener("click", () => selectAnswer(index, button));

    optionsContainer.appendChild(button);
  });

  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "Finish" : "Next";
}

// Check answer
function selectAnswer(selectedIndex, selectedButton) {
  if (answered) return;

  answered = true;

  const correctIndex = questions[currentQuestion].answer;
  const buttons = optionsContainer.querySelectorAll(".option-btn");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  if (selectedIndex === correctIndex) {
    selectedButton.classList.add("correct");
    feedback.textContent = "Correct Answer!";
    feedback.style.color = "green";
    score++;
  } else {
    selectedButton.classList.add("wrong");
    buttons[correctIndex].classList.add("correct");

    feedback.textContent = "Wrong Answer!";
    feedback.style.color = "red";
  }
}

// Next question
nextBtn.addEventListener("click", () => {
  if (!answered) {
    feedback.textContent = "Please select an answer first!";
    feedback.style.color = "red";
    return;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Display result
function showResult() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");

  const percentage = (score / questions.length) * 100;

  scoreElement.textContent = `Your Score: ${score} / ${questions.length}`;

  percentageElement.textContent = `Percentage: ${percentage}%`;

  if (percentage === 100) {
    commentElement.textContent = "Excellent! You are a Web Expert!";
  } else if (percentage >= 60) {
    commentElement.textContent = "Great Job! Keep learning!";
  } else {
    commentElement.textContent = "Keep Practicing! You can do better!";
  }
}

// Restart quiz
restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;

  result.classList.add("hidden");
  quiz.classList.remove("hidden");

  showQuestion();
});

// Start quiz
showQuestion();
