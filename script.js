const API_URL = "/api";

const tipsList = document.getElementById("tipsList");
const quizForm = document.getElementById("quizForm");
const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");

let quizData = [];

async function loadTips() {
  const response = await fetch(`${API_URL}/tips`);
  const tips = await response.json();

  tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
}

async function loadQuiz() {
  const response = await fetch(`${API_URL}/quiz`);
  quizData = await response.json();

  quizData.forEach((item, index) => {
    const questionBox = document.createElement("div");
    questionBox.className = "question";

    const questionTitle = document.createElement("h3");
    questionTitle.textContent = `${index + 1}. ${item.question}`;
    questionBox.appendChild(questionTitle);

    item.options.forEach((option) => {
      const label = document.createElement("label");
      label.className = "option";

      label.innerHTML = `
        <input type="radio" name="question-${index}" value="${option}" />
        ${option}
      `;

      questionBox.appendChild(label);
    });

    quizForm.appendChild(questionBox);
  });
}

submitBtn.addEventListener("click", async () => {
  const answers = quizData.map((_, index) => {
    const selected = document.querySelector(
      `input[name="question-${index}"]:checked`
    );

    return selected ? selected.value : "";
  });

  const response = await fetch(`${API_URL}/check-answers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ answers })
  });

  const data = await response.json();
  result.textContent = `Score: ${data.score}/${data.total}. ${data.message}`;
});

loadTips();
loadQuiz();
