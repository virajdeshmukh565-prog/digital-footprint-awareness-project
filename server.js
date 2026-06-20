const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

const tips = [
  "Think before you post. Your digital footprint can last for years.",
  "Use strong passwords and do not reuse the same password everywhere.",
  "Turn on two-factor authentication for important accounts.",
  "Do not share your address, phone number, school, or private details online.",
  "Check privacy settings on every social media account.",
  "Be careful before accepting friend requests from strangers.",
  "Report cyberbullying, scams, fake accounts, and suspicious messages.",
  "Remember that screenshots can be shared even if you delete a post.",
  "Do not click unknown links sent through messages or comments.",
  "Log out from shared computers after using your accounts.",
  "Keep your apps updated because updates often fix security problems.",
  "If something online makes you uncomfortable, talk to a trusted adult."
];

const quiz = [
  {
    question: "What is a digital footprint?",
    options: [
      "The mark your shoes leave",
      "The information you leave online",
      "A type of password",
      "A computer virus"
    ],
    answer: "The information you leave online"
  },
  {
    question: "Which password is safest?",
    options: ["123456", "password", "MyName123", "Blue!River92@Safe"],
    answer: "Blue!River92@Safe"
  },
  {
    question: "What should you do if a stranger asks for personal details online?",
    options: [
      "Share everything",
      "Ignore or block them",
      "Send your address",
      "Give your school name"
    ],
    answer: "Ignore or block them"
  },
  {
    question: "Why should you check privacy settings?",
    options: [
      "To control who sees your posts",
      "To make the app slower",
      "To delete the internet",
      "To get more spam"
    ],
    answer: "To control who sees your posts"
  },
  {
    question: "What should you do before clicking an unknown link?",
    options: [
      "Click quickly",
      "Check if it is trusted",
      "Share it with everyone",
      "Enter your password first"
    ],
    answer: "Check if it is trusted"
  },
  {
    question: "What is the best action if someone cyberbullies you?",
    options: [
      "Reply with insults",
      "Save proof, block, report, and ask for help",
      "Delete your phone",
      "Share private information"
    ],
    answer: "Save proof, block, report, and ask for help"
  }
];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.get("/api/tips", (req, res) => {
  res.json(tips);
});

app.get("/api/quiz", (req, res) => {
  res.json(quiz);
});

app.post("/api/check-answers", (req, res) => {
  const userAnswers = req.body.answers || [];
  let score = 0;

  quiz.forEach((item, index) => {
    if (userAnswers[index] === item.answer) {
      score += 1;
    }
  });

  res.json({
    score,
    total: quiz.length,
    message:
      score === quiz.length
        ? "Excellent! You understand social media safety well."
        : "Good try! Review the tips and try again."
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
