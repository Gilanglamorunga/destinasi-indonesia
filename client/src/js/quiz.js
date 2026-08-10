import { quizData } from "../data/quiz";

export function initQuiz() {
  const introCard = document.getElementById("quiz-intro");
  const boxCard = document.getElementById("quiz-box");
  const resultCard = document.getElementById("quiz-result");

  const startBtn = document.getElementById("start-quiz-btn");
  const nextBtn = document.getElementById("next-question-btn");
  const restartBtn = document.getElementById("restart-quiz-btn");

  const questionText = document.getElementById("quiz-question");
  const optionsGrid = document.getElementById("quiz-options");
  const explanationBox = document.getElementById("quiz-explanation");
  const stepCounter = document.getElementById("quiz-step-counter");
  const timerText = document.getElementById("quiz-timer");
  const progressFill = document.getElementById("quiz-progress");

  const resultTitle = document.getElementById("result-title");
  const resultScoreText = document.getElementById("result-score-text");
  const resultBadgeTitle = document.getElementById("result-badge-title");
  const resultDesc = document.getElementById("result-desc");
  const resultBadgeIcon = document.getElementById("result-badge-icon");

  if (!startBtn || !boxCard) return;

  let currentQuestionIndex = 0;
  let score = 0;
  let timerInterval = null;
  let timeLeft = 15;

  function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    if (timerText) timerText.innerText = `⏱️ ${timeLeft}s`;

    timerInterval = setInterval(() => {
      timeLeft--;
      if (timerText) timerText.innerText = `⏱️ ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        autoSubmitTimeOut();
      }
    }, 1000);
  }

  function loadQuestion() {
    clearInterval(timerInterval);
    const q = quizData[currentQuestionIndex];
    
    if (stepCounter) stepCounter.innerText = `Pertanyaan ${currentQuestionIndex + 1} dari ${quizData.length}`;
    if (progressFill) progressFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
    if (questionText) questionText.innerText = q.question;
    
    if (explanationBox) {
      explanationBox.classList.add("hidden");
      explanationBox.innerText = "";
    }
    
    if (nextBtn) nextBtn.classList.add("hidden");

    if (optionsGrid) {
      optionsGrid.innerHTML = q.options.map((opt, idx) => `
        <button class="quiz-option-btn" data-index="${idx}">
          <span class="opt-prefix">${String.fromCharCode(65 + idx)}.</span>
          <span>${opt}</span>
        </button>
      `).join('');

      optionsGrid.querySelectorAll(".quiz-option-btn").forEach(btn => {
        btn.addEventListener("click", () => handleSelectOption(parseInt(btn.dataset.index)));
      });
    }

    startTimer();
  }

  function handleSelectOption(selectedIndex) {
    clearInterval(timerInterval);
    const q = quizData[currentQuestionIndex];
    const optionBtns = optionsGrid.querySelectorAll(".quiz-option-btn");

    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("correct");
      }
      if (idx === selectedIndex && selectedIndex !== q.answer) {
        btn.classList.add("wrong");
      }
    });

    if (selectedIndex === q.answer) {
      score += 20;
    }

    if (explanationBox) {
      explanationBox.innerText = `💡 Penjelasan: ${q.explanation}`;
      explanationBox.classList.remove("hidden");
    }

    if (nextBtn) nextBtn.classList.remove("hidden");
  }

  function autoSubmitTimeOut() {
    const q = quizData[currentQuestionIndex];
    const optionBtns = optionsGrid.querySelectorAll(".quiz-option-btn");
    
    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("correct");
      }
    });

    if (explanationBox) {
      explanationBox.innerText = `⏳ Waktu Habis! 💡 ${q.explanation}`;
      explanationBox.classList.remove("hidden");
    }

    if (nextBtn) nextBtn.classList.remove("hidden");
  }

  function showResult() {
    boxCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    if (resultScoreText) resultScoreText.innerText = score;

    if (score === 100) {
      if (resultBadgeIcon) resultBadgeIcon.innerText = "👑";
      if (resultTitle) resultTitle.innerText = "Sempurna!";
      if (resultBadgeTitle) resultBadgeTitle.innerText = "Panglima Penjelajah Nusantara";
      if (resultDesc) resultDesc.innerText = "Luar biasa! Pengetahuanmu tentang kebudayaan dan alam Nusantara sangat sempurna!";
    } else if (score >= 60) {
      if (resultBadgeIcon) resultBadgeIcon.innerText = "🏆";
      if (resultTitle) resultTitle.innerText = "Hebat!";
      if (resultBadgeTitle) resultBadgeTitle.innerText = "Petualang Sejati";
      if (resultDesc) resultDesc.innerText = "Kamu memiliki pemahaman yang baik tentang tempat wisata dan kebudayaan Indonesia!";
    } else {
      if (resultBadgeIcon) resultBadgeIcon.innerText = "🌟";
      if (resultTitle) resultTitle.innerText = "Bagus!";
      if (resultBadgeTitle) resultBadgeTitle.innerText = "Penjelajah Pemula";
      if (resultDesc) resultDesc.innerText = "Terus jelajahi Indonesia Explorer untuk mengenal lebih banyak keajaiban Nusantara!";
    }
  }

  startBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    introCard.classList.add("hidden");
    resultCard.classList.add("hidden");
    boxCard.classList.remove("hidden");
    loadQuestion();
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      currentQuestionIndex = 0;
      score = 0;
      resultCard.classList.add("hidden");
      boxCard.classList.remove("hidden");
      loadQuestion();
    });
  }
}
