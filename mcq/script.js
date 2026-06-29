// ---------- BASE QUESTIONS (from document, with correct index based on answer key) ----------
const BASE_QUESTIONS = [
  { text: "What number is Khamsah?", options: ["3", "5", "7", "9"], correct: 1 },
  { text: "What number is 'Asharah?", options: ["8", "9", "10", "11"], correct: 2 },
  { text: "What number is 'Ishroon?", options: ["20", "30", "40", "50"], correct: 0 },
  { text: "What number is Thalaathoon?", options: ["13", "23", "30", "33"], correct: 2 },
  { text: "What number is Khamsoon?", options: ["15", "25", "50", "55"], correct: 2 },
  { text: "What number is Mi'ah?", options: ["10", "100", "1000", "200"], correct: 1 },
  { text: "What number is Mi'ataan?", options: ["100", "300", "200", "20"], correct: 2 },
  { text: "What number is Thalaathumi'ah?", options: ["300", "30", "130", "230"], correct: 0 },
  { text: "Arabic transliteration for 8 is:", options: ["Thamaaniyah", "Khamsah", "Sittah", "Sab'ah"], correct: 0 },
  { text: "Arabic transliteration for 12 is:", options: ["Ithnaa 'Ashar", "'Ishroon", "Ithnaan", "Khamsata 'Ashar"], correct: 0 },
  { text: "Arabic transliteration for 21 is:", options: ["Waahid wa 'Ishroon", "Ithnaan wa 'Ishroon", "'Ishroon", "Thalaathoon"], correct: 0 },
  { text: "Arabic transliteration for 50 is:", options: ["Khamsoon", "Khamsah", "Khamsumi'ah", "Khamsata 'Ashar"], correct: 0 },
  { text: "Arabic transliteration for 100 is:", options: ["Mi'ataan", "Alf", "Mi'ah", "Tis'oon"], correct: 2 },
  { text: "Arabic transliteration for 200 is:", options: ["Mi'ah", "Mi'ataan", "Thalaathumi'ah", "'Ishroon"], correct: 1 },
  { text: "Arabic transliteration for 300 is:", options: ["Thalaathoon", "Thalaathah", "Thalaathumi'ah", "Mi'ah"], correct: 2 },
  { text: "What is the First Name of Allah?", options: ["Ar-Raheem", "Allah", "Al-Malik", "Ar-Razzaaq"], correct: 1 },
  { text: "Ar-Rahmaan means:", options: ["The Most Merciful", "The King", "The Creator", "The Provider"], correct: 0 },
  { text: "Ar-Raheem means:", options: ["The Especially Merciful", "The Forgiver", "The Strong", "The Holy"], correct: 0 },
  { text: "Al-Malik means:", options: ["The King", "The Giver", "The Creator", "The Judge"], correct: 0 },
  { text: "Al-Quddoos means:", options: ["The Holy", "The Strong", "The Provider", "The King"], correct: 0 },
  { text: "As-Salaam means:", options: ["Peace", "The Source of Peace", "Safety", "Guide"], correct: 1 },
  { text: "Al-Mu'min means:", options: ["The Granter of Security", "The Creator", "The Forgiver", "The Judge"], correct: 0 },
  { text: "Al-Muhaymin means:", options: ["The Protector", "The King", "The Creator", "The Merciful"], correct: 0 },
  { text: "Al-'Azeez means:", options: ["The Mighty", "The Holy", "The Giver", "The Provider"], correct: 0 },
  { text: "Al-Jabbaar means:", options: ["The Compeller", "The Creator", "The Guide", "The Forgiver"], correct: 0 },
  { text: "Colour red in Arabic is:", options: ["Akhdar", "Azraq", "Ahmar", "Abyad"], correct: 2 },
  { text: "Colour blue in Arabic is:", options: ["Azraq", "Ahmar", "Aswad", "Asfar"], correct: 0 },
  { text: "Colour green in Arabic is:", options: ["Akhdar", "Abyad", "Azraq", "Aswad"], correct: 0 },
  { text: "Colour yellow in Arabic is:", options: ["Abyad", "Asfar", "Ahmar", "Azraq"], correct: 1 },
  { text: "Colour black in Arabic is:", options: ["Abyad", "Aswad", "Ahmar", "Akhdar"], correct: 1 },
  { text: "Colour white in Arabic is:", options: ["Abyad", "Asfar", "Aswad", "Azraq"], correct: 0 },
  { text: "Cat in Arabic is:", options: ["Kalb", "Qittah", "Hisan", "Samakah"], correct: 1 },
  { text: "Dog in Arabic is:", options: ["Kalb", "Qittah", "Asad", "Taa'ir"], correct: 0 },
  { text: "Horse in Arabic is:", options: ["Hisan", "Kalb", "Samakah", "Baab"], correct: 0 },
  { text: "Bird in Arabic is:", options: ["Taa'ir", "Asad", "Hisan", "Qalam"], correct: 0 },
  { text: "Fish in Arabic is:", options: ["Bayt", "Samakah", "Kitaab", "Madrasah"], correct: 1 },
  { text: "Lion in Arabic is:", options: ["Asad", "Hisan", "Kalb", "Taa'ir"], correct: 0 },
  { text: "Book in Arabic is:", options: ["Qalam", "Kitaab", "Baab", "Bayt"], correct: 1 },
  { text: "Pen in Arabic is:", options: ["Bayt", "Madrasah", "Qalam", "Kitaab"], correct: 2 },
  { text: "Door in Arabic is:", options: ["Baab", "Bayt", "Qittah", "Qalam"], correct: 0 },
  { text: "House in Arabic is:", options: ["Baab", "Bayt", "Kitaab", "Madrasah"], correct: 1 },
  { text: "School in Arabic is:", options: ["Masjid", "Madrasah", "Bayt", "Baab"], correct: 1 },
  { text: "How many pillars of Islam are there?", options: ["3", "4", "5", "6"], correct: 2 },
  { text: "How many daily prayers do Muslims perform?", options: ["3", "4", "5", "6"], correct: 2 },
  { text: "Who is the Final Prophet?", options: ["Musa (AS)", "Isa (AS)", "Muhammad (Sallallahu 'Alayhi wa Sallam)", "Nuh (AS)"], correct: 2 },
  { text: "What is the Holy Book of Islam?", options: ["Tawrah", "Injeel", "Qur'an", "Zabur"], correct: 2 },
  { text: "In which city was Prophet Muhammad (Sallallahu 'Alayhi wa Sallam) born?", options: ["Madinah", "Taif", "Makkah", "Jerusalem"], correct: 2 },
  { text: "What is the first month of the Islamic calendar?", options: ["Ramadan", "Muharram", "Safar", "Rajab"], correct: 1 },
  { text: "On which night was the Qur'an first revealed?", options: ["Laylatul Qadr", "Isra", "Arafah", "Ashura"], correct: 0 },
  { text: "Which angel brought revelation?", options: ["Mikail", "Israfil", "Jibril", "Malak al-Mawt"], correct: 2 },
  { text: "Who was the first wife of the Prophet (Sallallahu 'Alayhi wa Sallam)?", options: ["Aishah", "Khadijah", "Hafsah", "Zaynab"], correct: 1 },
  { text: "In which cave did the first revelation occur?", options: ["Thawr", "Hira", "Uhud", "Quba"], correct: 1 },
  { text: "What title was the Prophet known by before Prophethood?", options: ["Al-Amin", "Al-Qawi", "Al-Hakim", "Al-Malik"], correct: 0 },
  { text: "To which city did the Prophet migrate in the Hijrah?", options: ["Makkah", "Taif", "Madinah", "Tabuk"], correct: 2 },
  { text: "The Prophet's father was:", options: ["Abu Talib", "Abdullah", "Hamzah", "Abbas"], correct: 1 },
  { text: "The Prophet's mother was:", options: ["Fatimah", "Aaminah", "Khadijah", "Hafsah"], correct: 1 },
  { text: "Truthfulness is:", options: ["Bad", "Good", "Optional", "Unimportant"], correct: 1 },
  { text: "Should Muslims respect their parents?", options: ["No", "Sometimes", "Yes", "Rarely"], correct: 2 },
  { text: "What should you say after receiving a gift?", options: ["Sorry", "Thank you", "Goodbye", "Nothing"], correct: 1 },
  { text: "Before entering a room we should:", options: ["Run in", "Seek permission", "Shout", "Ignore"], correct: 1 },
  { text: "Should Muslims be kind to animals?", options: ["No", "Only pets", "Yes", "Sometimes"], correct: 2 },
  { text: "What do we say before eating?", options: ["Bismillah", "SubhanAllah", "Astaghfirullah", "Ameen"], correct: 0 },
  { text: "What do we say after eating?", options: ["Alhamdulillah", "Takbir", "Tasbih", "Salam"], correct: 0 },
  { text: "Which dua is recommended before sleeping?", options: ["Sleeping dua", "Adhan", "Iqamah", "Khutbah"], correct: 0 },
  { text: "What do we say after waking up?", options: ["Alhamdulillah", "Good Night", "Takbir only", "Nothing"], correct: 0 },
  { text: "Actions are judged by:", options: ["Intentions", "Money", "Age", "Strength"], correct: 0 },
  { text: "The best among you are those with the best:", options: ["Sports skills", "Character", "Wealth", "Size"], correct: 1 },
  { text: "Smiling is:", options: ["Charity", "Sinful", "Optional", "Disliked"], correct: 0 },
  { text: "Islam teaches cleanliness.", options: ["True", "False", "Sometimes", "Rarely"], correct: 0 },
  { text: "Muslims should be kind to:", options: ["Everyone", "Friends only", "Family only", "Muslims only"], correct: 0 },
  { text: "Fasting Ramadan is which pillar of Islam?", options: ["1st", "2nd", "3rd", "4th"], correct: 3 },
  { text: "Zakah is which pillar of Islam?", options: ["1st", "2nd", "3rd", "4th"], correct: 2 },
  { text: "How many pillars of Iman are there?", options: ["4", "5", "6", "7"], correct: 2 },
  { text: "We believe in Allah, angels, books and:", options: ["Planets", "Messengers", "Kings", "Tribes"], correct: 1 },
  { text: "The language of the Qur'an is:", options: ["English", "Urdu", "Arabic", "Turkish"], correct: 2 }
];

function sanitizeQuestionOptions(question) {
  const cleanedOptions = (Array.isArray(question.options) ? question.options : [])
    .map(opt => String(opt || '').trim())
    .filter(Boolean)
    .filter(opt => !/^(answers?|answer\s*key|key)\b/i.test(opt))
    .filter(opt => !/^\d+\s*[\)\.\-:]\s*[A-D]/i.test(opt))
    .filter(opt => !(/\b\d+\s*[\)\.\-:]\s*[A-D]\b/i.test(opt) && opt.includes(',')));

  if (!cleanedOptions.length) return { options: [], correct: null };

  const fallbackCorrect = typeof question.correct === 'number' && question.correct >= 0 && question.correct < cleanedOptions.length
    ? question.correct
    : null;

  return {
    options: cleanedOptions,
    correct: fallbackCorrect
  };
}

function shuffleOptions(questions) {
  return questions.map(q => {
    const safeQuestion = sanitizeQuestionOptions(q);
    const correctText = safeQuestion.options[safeQuestion.correct];
    const shuffledOptions = [...safeQuestion.options];
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }
    const newCorrectIndex = shuffledOptions.indexOf(correctText);
    return {
      text: q.text,
      options: shuffledOptions,
      correct: newCorrectIndex
    };
  });
}

// Questions organized by section (loaded from questions.json if available)
let QUESTIONS_BY_SECTION = {
  "Default": shuffleOptions(BASE_QUESTIONS)
};
let SELECTED_SECTIONS = [];
let SAVED_SUBJECTS = []; // array of {name, sections}
let ACTIVE_QUESTIONS = [];
let QUESTIONS = [];
let TOTAL_QS = 0;
let userAnswers = [];
let currentIndex = 0;
let timerInterval = null;
let timeLeft = 5400; // 90 minutes = 5400 seconds
let autoAdvanceTimeout = null;

let startView, quizView, resultView;
let timerDisplay, currentQNumSpan, totalQNumSpan, answeredCountSpan;
let questionTextEl, optionsContainer;
let startBtn, submitBtn, restartBtn;
let finalScoreSpan, resultsListDiv;

// Preload audio (user should place correct.mp3 and wrong.mp3 in the same folder)
let AUDIO_CORRECT = null;
let AUDIO_WRONG = null;
try {
  AUDIO_CORRECT = new Audio('correct.mp3');
  AUDIO_WRONG = new Audio('wrong.mp3');
  // small volumes to avoid loud pops
  AUDIO_CORRECT.volume = 0.9;
  AUDIO_WRONG.volume = 0.9;
} catch (e) {
  AUDIO_CORRECT = null;
  AUDIO_WRONG = null;
}

function playSound(type) {
  // If audio files are provided, play them (create new Audio to allow overlap)
  try {
    if (type === 'correct' && AUDIO_CORRECT) {
      const a1 = AUDIO_CORRECT.cloneNode();
      const a2 = AUDIO_CORRECT.cloneNode();
      a1.play().catch(() => {});
      setTimeout(() => a2.play().catch(() => {}), 140);
      return;
    }
    if (type === 'wrong' && AUDIO_WRONG) {
      const a1 = AUDIO_WRONG.cloneNode();
      const a2 = AUDIO_WRONG.cloneNode();
      a1.play().catch(() => {});
      setTimeout(() => a2.play().catch(() => {}), 140);
      return;
    }
  } catch (e) {
    // ignore and fallback to oscillator
  }

  // fallback beep using WebAudio
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const freq = type === 'correct' ? 880 : 440;
    const playBeep = (tOffset, dur, vol) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = vol;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime + tOffset;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.00001, now + dur);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    };
    playBeep(0, 0.18, 0.18);
    setTimeout(() => playBeep(0, 0.12, 0.12), 150);
  } catch (e) {}
}

const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .option-feedback-correct {
    background: #2b9348 !important;
    border-color: #1c6e36 !important;
    color: white;
    transform: scale(0.98);
  }
  .option-feedback-wrong {
    background: #e01e37 !important;
    border-color: #a4161a !important;
    color: white;
    transform: scale(0.98);
  }
  body.flash-correct { background: #b7ef9c !important; transition: 0.08s; }
  body.flash-wrong { background: #f7b2b2 !important; transition: 0.08s; }
`;
document.head.appendChild(styleSheet);

function applyTemporaryFeedback(buttonElement, isCorrect) {
  if (!buttonElement) return;
  const className = isCorrect ? 'option-feedback-correct' : 'option-feedback-wrong';
  buttonElement.classList.add(className);
  setTimeout(() => buttonElement.classList.remove(className), 300);
}

function flashBody(isCorrect) {
  const body = document.body;
  const flashClass = isCorrect ? 'flash-correct' : 'flash-wrong';
  body.classList.add(flashClass);
  setTimeout(() => body.classList.remove(flashClass), 250);
}

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimerUI() {
  if (timerDisplay) timerDisplay.innerText = `⏱️ ${formatTime(timeLeft)}`;
  if (timerDisplay) timerDisplay.style.background = '';
  if (timeLeft <= 60 && timerDisplay) timerDisplay.style.background = '#b91c1caa';
}

function updateAnsweredCount() {
  if (!answeredCountSpan) return;
  const answered = Array.isArray(userAnswers) ? userAnswers.filter(a => a !== null).length : 0;
  answeredCountSpan.innerText = answered;
}

function handleAnswer(selectedIdx, buttonElement) {
  if (userAnswers[currentIndex] !== null) return;
  const allOptions = document.querySelectorAll('.option-btn');
  allOptions.forEach(btn => btn.disabled = true);

  const isCorrect = selectedIdx === QUESTIONS[currentIndex].correct;
  userAnswers[currentIndex] = selectedIdx;

  playSound(isCorrect ? 'correct' : 'wrong');
  applyTemporaryFeedback(buttonElement, isCorrect);
  flashBody(isCorrect);
  updateAnsweredCount();
  renderCurrentQuestion();

  if (autoAdvanceTimeout) clearTimeout(autoAdvanceTimeout);
  autoAdvanceTimeout = setTimeout(() => {
    if (currentIndex === TOTAL_QS - 1) return;
    goToNextQuestion();
    const newOptions = document.querySelectorAll('.option-btn');
    newOptions.forEach(btn => btn.disabled = false);
  }, 800);
}

function renderCurrentQuestion() {
  const q = QUESTIONS[currentIndex];
  questionTextEl.innerText = q.text;
  currentQNumSpan.innerText = currentIndex + 1;
  const letters = ['A', 'B', 'C', 'D'];
  const selectedVal = userAnswers[currentIndex];
  optionsContainer.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (selectedVal === idx) btn.classList.add('selected-option');
    if (selectedVal !== null) btn.disabled = true;

    const prefix = document.createElement('span');
    prefix.className = 'option-prefix';
    prefix.innerText = letters[idx];

    const textSpan = document.createElement('span');
    textSpan.innerText = opt;

    btn.appendChild(prefix);
    btn.appendChild(textSpan);
    btn.addEventListener('click', () => handleAnswer(idx, btn));
    optionsContainer.appendChild(btn);
  });
}

function showResults() {
  stopTimer();
  if (autoAdvanceTimeout) clearTimeout(autoAdvanceTimeout);
  if (startView) startView.classList.remove('active');
  if (quizView) quizView.classList.remove('active');
  if (resultView) resultView.classList.add('active');
  const user = window.__QUIZ_USER || { name: '', class: '', sections: [] };
  let score = 0;
  const details = [];
  for (let i = 0; i < TOTAL_QS; i++) {
    const userChoice = userAnswers[i];
    const isCorrect = (userChoice !== null && userChoice === QUESTIONS[i].correct);
    if (isCorrect) score++;
    const correctText = QUESTIONS[i].options[QUESTIONS[i].correct] || 'N/A';
    const userText = userChoice !== null ? QUESTIONS[i].options[userChoice] : 'Not answered';
    details.push({
      question: QUESTIONS[i].text,
      userAnswer: userText,
      correctAnswer: correctText,
      isCorrect,
      section: QUESTIONS[i].section || 'Default'
    });
  }

  const pctOverall = TOTAL_QS ? Math.round((score / TOTAL_QS) * 100) : 0;
  finalScoreSpan.innerText = `Score: ${score} / ${TOTAL_QS} (${pctOverall}%)`;
  resultsListDiv.innerHTML = '';

  // Student info
  const infoDiv = document.createElement('div');
  infoDiv.className = 'result-item';
  infoDiv.innerHTML = `<div style="font-weight:600;margin-bottom:6px">Student: ${user.name || '-'} &nbsp; • &nbsp; Class: ${user.class || '-'}</div>`;
  resultsListDiv.appendChild(infoDiv);

  // Per-section stats (only for selected sections in the user record)
  const sections = user.sections && user.sections.length ? user.sections : Array.from(new Set(details.map(d => d.section)));
  sections.forEach(sec => {
    const items = details.filter(d => d.section === sec);
    const total = items.length;
    const answered = items.filter(d => d.userAnswer !== 'Not answered').length;
    const correct = items.filter(d => d.isCorrect).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `<div class="result-question">Section: ${sec}</div>
      <div class="result-answer">Answered: ${answered} / ${total}</div>
      <div class="result-answer">Correct: ${correct}</div>
      <div class="result-answer">Percentage: ${pct}%</div>`;
    resultsListDiv.appendChild(div);
  });

  // Detailed per-question list
  details.forEach((det, idx) => {
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `
      <div class="result-question">${idx + 1}. ${det.question}</div>
      <div class="result-answer">📌 Your answer: ${det.userAnswer} ${det.isCorrect ? '✅' : '❌'}</div>
      <div class="result-answer">📖 Correct answer: ${det.correctAnswer}</div>
      <div class="result-answer">Section: ${det.section}</div>
    `;
    resultsListDiv.appendChild(div);
  });
}

function restartQuiz() {
  stopTimer();
  if (autoAdvanceTimeout) clearTimeout(autoAdvanceTimeout);
  userAnswers = new Array(TOTAL_QS).fill(null);
  currentIndex = 0;
  timeLeft = TOTAL_QS ? TOTAL_QS * 13 : 5400;
  updateTimerUI();
  updateAnsweredCount();
  renderCurrentQuestion();
  if (startView) startView.classList.add('active');
  if (quizView) quizView.classList.remove('active');
  if (resultView) resultView.classList.remove('active');
}

function startQuiz() {
  // legacy: no-op (start flow replaced by startQuizWithSelection)
}

// Build active questions list from selected or saved subjects
function composeActiveQuestions(sections) {
  ACTIVE_QUESTIONS = [];
  sections.forEach(sec => {
    const qs = QUESTIONS_BY_SECTION[sec] || [];
    qs.forEach(q => {
      // attach section info and shuffle options
      const safeQuestion = sanitizeQuestionOptions(q);
      const copy = { text: q.text, options: [...safeQuestion.options], correct: safeQuestion.correct, section: sec };
      if (copy.options && copy.options.length > 1) {
        const correctText = (typeof copy.correct === 'number') ? copy.options[copy.correct] : null;
        for (let i = copy.options.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy.options[i], copy.options[j]] = [copy.options[j], copy.options[i]];
        }
        copy.correct = correctText ? copy.options.indexOf(correctText) : null;
      }
      ACTIVE_QUESTIONS.push(copy);
    });
  });
  // shuffle ACTIVE_QUESTIONS for variety
  for (let i = ACTIVE_QUESTIONS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ACTIVE_QUESTIONS[i], ACTIVE_QUESTIONS[j]] = [ACTIVE_QUESTIONS[j], ACTIVE_QUESTIONS[i]];
  }
  QUESTIONS = ACTIVE_QUESTIONS;
  TOTAL_QS = QUESTIONS.length;
  userAnswers = new Array(TOTAL_QS).fill(null);
}

function goToNextQuestion() {
  if (currentIndex < TOTAL_QS - 1) {
    currentIndex++;
    renderCurrentQuestion();
    updateAnsweredCount();
    if (currentQNumSpan) currentQNumSpan.innerText = currentIndex + 1;
  }
}

function startTimer() {
  if (timerInterval) return; // already running
  // set UI values
  if (totalQNumSpan) totalQNumSpan.innerText = TOTAL_QS || 0;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft = Math.max(0, timeLeft - 1);
    updateTimerUI();
    if (timeLeft <= 0) {
      stopTimer();
      showResults();
    }
  }, 1000);
}

function stopTimer() {
  if (!timerInterval) return;
  clearInterval(timerInterval);
  timerInterval = null;
}

function getCheckedSections() {
  const boxes = document.querySelectorAll('.section-checkbox');
  const selected = [];
  boxes.forEach(b => { if (b.checked) selected.push(b.value); });
  return selected;
}

function renderSavedSubjects() {
  const el = document.getElementById('savedSubjectsList');
  el.innerHTML = '';
  SAVED_SUBJECTS.forEach((s, idx) => {
    const div = document.createElement('div');
    div.style.padding = '6px 8px';
    div.style.border = '1px solid #ddd';
    div.style.marginBottom = '6px';
    div.style.borderRadius = '8px';
    div.innerHTML = `<strong>${s.name}</strong>: ${s.sections.join(', ')} <button data-idx='${idx}' class='remove-subject' style='float:right;'>Remove</button>`;
    el.appendChild(div);
  });
  document.querySelectorAll('.remove-subject').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = Number(e.currentTarget.dataset.idx);
      SAVED_SUBJECTS.splice(idx, 1);
      renderSavedSubjects();
    });
  });
}

async function loadQuestionsFromJSON() {
  try {
    const resp = await fetch('questions.json', {cache: 'no-store'});
    if (!resp.ok) throw new Error('no json');
    const data = await resp.json();
    // expect { sections: [{ name, questions:[{text,options,correct}] }] }
    if (Array.isArray(data.sections)) {
      QUESTIONS_BY_SECTION = {};
      data.sections.forEach(s => {
        QUESTIONS_BY_SECTION[s.name] = s.questions.map(q => {
          const safeQuestion = sanitizeQuestionOptions(q);
          return {text: q.text, options: safeQuestion.options, correct: typeof safeQuestion.correct === 'number' ? safeQuestion.correct : null};
        });
      });
    }
  } catch (e) {
    // fallback already has Default
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  startView = document.getElementById('startView');
  quizView = document.getElementById('quizView');
  resultView = document.getElementById('resultView');
  timerDisplay = document.getElementById('timerDisplay');
  currentQNumSpan = document.getElementById('currentQNum');
  totalQNumSpan = document.getElementById('totalQNum');
  answeredCountSpan = document.getElementById('answeredCount');
  questionTextEl = document.getElementById('questionText');
  optionsContainer = document.getElementById('optionsContainer');
  startBtn = document.getElementById('startBtn');
  submitBtn = document.getElementById('submitBtn');
  restartBtn = document.getElementById('restartBtn');
  finalScoreSpan = document.getElementById('finalScore');
  resultsListDiv = document.getElementById('resultsList');
  const sectionsContainer = document.getElementById('sectionsContainer');
  const savedSubjectsList = document.getElementById('savedSubjectsList');
  const userNameInput = document.getElementById('userName');
  const userClassInput = document.getElementById('userClass');

  await loadQuestionsFromJSON();

  // build sections UI
  sectionsContainer.innerHTML = '';
  Object.keys(QUESTIONS_BY_SECTION).forEach(name => {
    const id = `sec_${name.replace(/[^a-z0-9]/gi,'_')}`;
    const wrapper = document.createElement('label');
    wrapper.style.display = 'flex';
    wrapper.style.alignItems = 'center';
    wrapper.style.gap = '8px';
    wrapper.innerHTML = `<input type='checkbox' class='section-checkbox' id='${id}' value='${name}' /> <span>${name}</span>`;
    sectionsContainer.appendChild(wrapper);
  });

  // Auto-save: any selected sections will be added to saved subjects when starting the quiz.

  startBtn.addEventListener('click', () => {
    const userName = (userNameInput && userNameInput.value) ? userNameInput.value.trim() : '';
    const userClass = (userClassInput && userClassInput.value) ? userClassInput.value.trim() : '';
    if (!userName) return alert('Please enter your name');
    // determine sections to use: prefer checked boxes; fallback to saved subjects
    let checkedSections = getCheckedSections();
    let sectionsToUse = checkedSections.length ? checkedSections : (SAVED_SUBJECTS.length ? Array.from(new Set(SAVED_SUBJECTS.flatMap(s => s.sections))) : []);
    // auto-save any newly selected sections individually
    if (checkedSections.length) {
      checkedSections.forEach(sec => {
        if (!SAVED_SUBJECTS.some(s => s.name === sec)) {
          SAVED_SUBJECTS.push({ name: sec, sections: [sec] });
        }
      });
      renderSavedSubjects();
    }
    if (!sectionsToUse.length) return alert('Select at least one section');
    // save current user info
    window.__QUIZ_USER = { name: userName, class: userClass, sections: sectionsToUse };
    // compose active questions and start
    composeActiveQuestions(sectionsToUse);
    totalQNumSpan.innerText = TOTAL_QS;
    // set timer based on number of questions: 13 seconds per question
    timeLeft = TOTAL_QS * 13;
    updateAnsweredCount();
    currentIndex = 0;
    renderCurrentQuestion();
    // switch views
    startView.classList.remove('active');
    quizView.classList.add('active');
    resultView.classList.remove('active');
    startTimer();
  });

  // submit and restart handlers
  submitBtn.addEventListener('click', () => {
    if (confirm('Submit your quiz? The timer will stop.')) showResults();
  });
  restartBtn.addEventListener('click', restartQuiz);
});
