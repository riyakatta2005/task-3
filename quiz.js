// 🔀 Utility function to shuffle any array
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// 🧠 Question Bank
let questions = [
  {
    q: "HTML stands for?",
    o: ["Hyper Text Markup Language", "High Text", "Home Tool", "None"],
    a: "Hyper Text Markup Language"
  },
  {
    q: "CSS is used for?",
    o: ["Styling", "Logic", "Database", "Security"],
    a: "Styling"
  },
  {
    q: "JavaScript is?",
    o: ["Programming Language", "Browser", "Markup", "Styling"],
    a: "Programming Language"
  },
  {
    q: "Which tag is used for links?",
    o: ["<a>", "<p>", "<img>", "<div>"],
    a: "<a>"
  }
];

// 🔀 Shuffle questions
questions = shuffle(questions);

// 🔀 Shuffle options for each question
questions.forEach(q => shuffle(q.o));

let index = 0;
let score = 0;
let time = 10;

const user = localStorage.getItem("user");
document.getElementById("welcome").innerText = `Welcome, ${user}`;

// ⏳ Timer logic
let timer = setInterval(() => {
  time--;
  document.getElementById("timer").innerText = `Time: ${time}s`;

  if (time === 0) {
    nextQuestion();
  }
}, 1000);

function loadQuestion() {
  time = 10;
  document.getElementById("timer").innerText = `Time: ${time}s`;

  const q = questions[index];
  document.getElementById("question").innerText = q.q;

  const options = document.getElementById("options");
  options.innerHTML = "";

  q.o.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt);
    options.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === questions[index].a) score++;
  nextQuestion();
}

function nextQuestion() {
  index++;

  if (index >= questions.length) {
    clearInterval(timer);
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  } else {
    loadQuestion();
  }
}

loadQuestion();
