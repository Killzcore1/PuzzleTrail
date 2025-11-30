// --- Sample Data ---
const quizzes = [
  { question: "What does a knocking engine sound indicate?", options: ["Low oil", "Bad spark plug", "Worn bearings", "Overheating"], answer: 2 },
  { question: "What tool is used to measure brake pad thickness?", options: ["Caliper", "Torque wrench", "Screwdriver", "Hammer"], answer: 0 }
];

const flashcards = [
  { term: "Torque Wrench", definition: "Tool used to apply specific torque to a fastener." },
  { term: "Piston Rings", definition: "Seals combustion chamber, controls oil consumption." }
];

let vipUnlocked = false;

document.getElementById("vipBtn").addEventListener("click", () => {
  vipUnlocked = true;
  alert("VIP Unlocked! Access to advanced quizzes and flashcards enabled.");
  loadQuizzes();
  loadFlashcards();
});

function loadQuizzes() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";
  quizzes.forEach((quiz, index) => {
    if (!vipUnlocked && index > 0) return;
    const qDiv = document.createElement("div");
    qDiv.innerHTML = `<p>${quiz.question}</p>`;
    quiz.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.onclick = () => { if(i === quiz.answer) alert("Correct!"); else alert("Wrong, try again!"); };
      qDiv.appendChild(btn);
    });
    container.appendChild(qDiv);
  });
}

function loadFlashcards() {
  const container = document.getElementById("flashcardContainer");
  container.innerHTML = "";
  flashcards.forEach(card => {
    if (!vipUnlocked && flashcards.indexOf(card) > 1) return;
    const div = document.createElement("div");
    div.className = "flashcard";
    div.innerHTML = `<p class="term">${card.term}</p><p class="definition" style="display:none">${card.definition}</p>`;
    div.onclick = () => { const def = div.querySelector(".definition"); def.style.display = def.style.display === "none" ? "block" : "none"; };
    container.appendChild(div);
  });
}

document.getElementById("shuffleFlashcards").addEventListener("click", () => {
  flashcards.sort(() => Math.random() - 0.5);
  loadFlashcards();
});

loadQuizzes();
loadFlashcards();
