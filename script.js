 const quizData = [
  {
    question: "What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "High Text Machine Language",
    c: "Hyperlinks and Text Markup Language",
    d: "Home Tool Markup Language",
    correct: "a",
  },
  {
    question: "Which language is used for styling web pages?",
    a: "HTML",
    b: "JQuery",
    c: "CSS",
    d: "XML",
    correct: "c",
  },
  {
    question: "Which is not a JavaScript Framework?",
    a: "React",
    b: "Angular",
    c: "Vue",
    d: "Django",
    correct: "d",
  },
  {
    question: "Which language runs in a web browser?",
    a: "Python",
    b: "C",
    c: "Java",
    d: "JavaScript",
    correct: "d",
  }
];

const questionEl = document.getElementById("question");
const options = [
  document.getElementById("option_1"),
  document.getElementById("option_2"),
  document.getElementById("option_3"),
  document.getElementById("option_4")
];
const answersEls = document.querySelectorAll(".answer");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  options[0].innerText = currentQuizData.a;
  options[1].innerText = currentQuizData.b;
  options[2].innerText = currentQuizData.c;
  options[3].innerText = currentQuizData.d;
}

function deselectAnswers() {
  answersEls.forEach(el => el.checked = false);
}

function getSelected() {
  let answer;
  answersEls.forEach(el => {
    if (el.checked) answer = el.id;
  });
  return answer;
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }
    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      document.getElementById("quiz").innerHTML = `
        <h2>You answered ${score}/${quizData.length} questions correctly 🎉</h2>
        <button onclick="location.reload()">Play Again</button>
      `;
    }
  }
});
