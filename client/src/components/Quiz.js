export const Quiz = () => {
  return `
    <section class="quiz-section section-padding" id="quiz">
      <div class="container">
        
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-subtitle">🎯 Uji Wawasan Nusantara</span>
          <h2 class="section-title">Kuis Jelajah Kebudayaan & Wisata</h2>
          <p class="section-desc">Seberapa jauh kamu mengenal kekayaan kekayaan alam, budaya, dan kuliner Indonesia? Uji kemampuanmu sekarang!</p>
        </div>

        <div class="quiz-container" data-aos="fade-up" data-aos-delay="150">
          
          <!-- Quiz Intro Card -->
          <div class="quiz-card" id="quiz-intro">
            <div class="quiz-badge-icon">🧠</div>
            <h3>Tantangan Jelajah Nusantara</h3>
            <p>Jawab 5 pertanyaan menarik seputar kekayaan Indonesia. Dapatkan skor tertinggi dan klaim gelar lencana Penjelajah Sejati!</p>
            <button class="btn-primary quiz-btn" id="start-quiz-btn">
              ⚡ Mulai Kuis Sekarang
            </button>
          </div>

          <!-- Quiz Question Card (Hidden initially) -->
          <div class="quiz-card hidden" id="quiz-box">
            <div class="quiz-progress-bar">
              <div class="quiz-progress-fill" id="quiz-progress"></div>
            </div>
            
            <div class="quiz-header-meta">
              <span class="quiz-step" id="quiz-step-counter">Pertanyaan 1 dari 5</span>
              <span class="quiz-timer" id="quiz-timer">⏱️ 15s</span>
            </div>

            <h3 class="quiz-question-text" id="quiz-question">...</h3>

            <div class="quiz-options-grid" id="quiz-options">
              <!-- Options injected dynamically -->
            </div>

            <div class="quiz-explanation hidden" id="quiz-explanation">
              <!-- Explanation text -->
            </div>

            <div class="quiz-footer-action">
              <button class="btn-primary quiz-btn hidden" id="next-question-btn">
                Lanjut Pertanyaan ➔
              </button>
            </div>
          </div>

          <!-- Quiz Result Card (Hidden initially) -->
          <div class="quiz-card hidden" id="quiz-result">
            <div class="result-trophy-box" id="result-badge-icon">🏆</div>
            <h3 id="result-title">Selamat!</h3>
            <div class="result-score-display">
              <span class="score-number" id="result-score-text">100</span>
              <span class="score-label">Skor Akhir</span>
            </div>
            <div class="result-badge-title" id="result-badge-title">Panglima Penjelajah Nusantara</div>
            <p class="result-desc" id="result-desc">Kamu memiliki pengetahuan kebudayaan yang luar biasa mahir!</p>
            
            <button class="btn-primary quiz-btn" id="restart-quiz-btn">
              🔄 Coba Kuis Lagi
            </button>
          </div>

        </div>

      </div>
    </section>
  `;
};
