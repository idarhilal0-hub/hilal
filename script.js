const commands = [
  {
    name: "print",
    role: "طباعة",
    category: "io",
    desc: "تطبع نصاً أو رقماً أو نتيجة على الشاشة.",
    example: 'print("مرحباً يا بطل!")',
    output: "مرحباً يا بطل!"
  },
  {
    name: "input",
    role: "إدخال",
    category: "io",
    desc: "تأخذ معلومة يكتبها المستخدم من لوحة المفاتيح.",
    example: 'name = input("ما اسمك؟ ")\nprint("أهلاً", name)',
    output: "ما اسمك؟ أحمد\nأهلاً أحمد"
  },
  {
    name: "if",
    role: "شرط",
    category: "logic",
    desc: "تتحقق من شرط معين؛ إذا كان صحيحاً تنفذ الكود بداخلها.",
    example: 'score = 10\nif score == 10:\n    print("ممتاز!")',
    output: "ممتاز!"
  },
  {
    name: "else",
    role: "بديل الشرط",
    category: "logic",
    desc: "تنفذ أوامر بديلة إذا لم يتحقق شرط if.",
    example: 'age = 7\nif age >= 10:\n    print("كبير")\nelse:\n    print("صغير وذكي!")',
    output: "صغير وذكي!"
  },
  {
    name: "and",
    role: "شرط مركب",
    category: "logic",
    desc: "تربط شرطين؛ يجب أن يتحقق كلاهما معاً.",
    example: 'age = 9\nhas_pc = True\nif age >= 8 and has_pc:\n    print("يمكنك البدء")',
    output: "يمكنك البدء"
  },
  {
    name: "for",
    role: "تكرار محدد",
    category: "loop",
    desc: "تكرر تنفيذ الأوامر لعدد محدد من المرات.",
    example: 'for i in range(3):\n    print("بايثون")',
    output: "بايثون\nبايثون\nبايثون"
  },
  {
    name: "range",
    role: "سلسلة أرقام",
    category: "loop",
    desc: "تُنشئ تسلسلاً من الأرقام (تُستخدم كثيراً مع for).",
    example: 'for num in range(1, 6):\n    print(num)',
    output: "1\n2\n3\n4\n5"
  },
  {
    name: "while",
    role: "تكرار بشرط",
    category: "loop",
    desc: "تستمر في التكرار ما دام الشرط صحيحاً.",
    example: 'count = 1\nwhile count <= 3:\n    print("الخطوة", count)\n    count += 1',
    output: "الخطوة 1\nالخطوة 2\nالخطوة 3"
  }
];

const baseQuizQuestions = [
  {
    q: "أي أمر نستخدمه لطباعة جملة على الشاشة؟",
    options: ["print", "input", "range", "if"],
    answer: "print"
  },
  {
    q: "أي أمر نستخدمه لإنشاء سلسلة من الأرقام من 1 إلى 5؟",
    options: ["while", "range", "else", "and"],
    answer: "range"
  },
  {
    q: "إذا أردنا أخذ اسم المستخدم من لوحة المفاتيح نستخدم:",
    options: ["print", "for", "input", "if"],
    answer: "input"
  },
  {
    q: "أي كلمة نستخدمها لربط شرطين معاً يجب أن يتحققا؟",
    options: ["and", "for", "range", "input"],
    answer: "and"
  },
  {
    q: "أي أمر ينفذ كوداً بديلاً إذا لم يتحقق شرط if؟",
    options: ["while", "else", "print", "for"],
    answer: "else"
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ================= حفظ التقدم والوضع الليلي ================= */
let savedCommands = [];
try {
  savedCommands = JSON.parse(localStorage.getItem("hilal_python_saved") || "[]");
} catch {
  savedCommands = [];
}

let activeFilter = "all";
let searchQuery = "";
const openCards = new Set();

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("hilal_theme") === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("hilal_theme", "light");
    themeToggle.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("hilal_theme", "dark");
    themeToggle.textContent = "☀️";
  }
});

/* ================= نسخ آمن ================= */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // ننتقل إلى البديل بالأسفل
    }
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/* ================= تحديث شريط التقدم ================= */
function updateProgress() {
  const count = savedCommands.length;
  const total = commands.length;
  const pct = Math.round((count / total) * 100);
  document.getElementById("progressText").textContent = `${count} / ${total} محفوظة`;
  document.getElementById("progressFill").style.width = `${pct}%`;
  document.getElementById("progressBar").setAttribute("aria-valuenow", String(pct));

  const hint = document.getElementById("progressHint");
  if (count === 0) {
    hint.textContent = 'اضغط على زر "تم الحفظ" داخل كل بطاقة لزيادة تقدمك!';
  } else if (count < total) {
    hint.textContent = `أحسنت! بقي لك ${total - count} أوامر لإتقان الأساسيات.`;
  } else {
    hint.textContent = "🎉 مبروك يا بطل! لقد حفظت جميع الأوامر الأساسية في بايثون.";
  }
}

document.getElementById("resetProgressBtn").addEventListener("click", () => {
  if (savedCommands.length === 0) return;
  if (confirm("هل تريد تصفير جميع الأوامر المحفوظة؟")) {
    savedCommands = [];
    localStorage.setItem("hilal_python_saved", JSON.stringify(savedCommands));
    updateProgress();
    renderCards();
  }
});

/* ================= عرض البطاقات ================= */
const grid = document.getElementById("cardsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");

function renderCards() {
  grid.innerHTML = "";
  const q = searchQuery.trim().toLowerCase();
  const list = commands.filter((c) => {
    const matchesCategory = activeFilter === "all" || c.category === activeFilter;
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  emptyState.classList.toggle("hidden", list.length > 0);

  list.forEach((item) => {
    const isSaved = savedCommands.includes(item.name);
    const isOpen = openCards.has(item.name);
    const card = document.createElement("article");
    card.className = `cmd-card ${isSaved ? "memorized" : ""} ${isOpen ? "open" : ""}`;
    card.innerHTML = `
      <div>
        <div class="cmd-head">
          <code class="cmd-name">${item.name}</code>
          <span class="tag">${item.role}</span>
        </div>
        <p class="cmd-desc">${item.desc}</p>
        <div class="cmd-details">
          <div class="code-wrap">
            <pre class="cmd-example"></pre>
            <button class="copy-btn" type="button">نسخ</button>
          </div>
          <div class="cmd-output"></div>
        </div>
      </div>
      <div class="card-footer">
        <span class="toggle-hint">${isOpen ? "إخفاء المثال" : "اضغط لعرض المثال"}</span>
        <button class="mark-btn ${isSaved ? "done" : ""}" type="button">
          ${isSaved ? "✓ محفوظ" : "تم الحفظ"}
        </button>
      </div>
    `;

    card.querySelector(".cmd-example").textContent = item.example;
    card.querySelector(".cmd-output").textContent = `▶ ${item.output}`;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".copy-btn") || e.target.closest(".mark-btn")) return;
      const nowOpen = card.classList.toggle("open");
      if (nowOpen) {
        openCards.add(item.name);
      } else {
        openCards.delete(item.name);
      }
      card.querySelector(".toggle-hint").textContent = nowOpen ? "إخفاء المثال" : "اضغط لعرض المثال";
    });

    const copyBtn = card.querySelector(".copy-btn");
    copyBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const ok = await copyText(item.example);
      copyBtn.textContent = ok ? "تم النسخ ✓" : "تعذر النسخ";
      setTimeout(() => (copyBtn.textContent = "نسخ"), 1500);
    });

    const markBtn = card.querySelector(".mark-btn");
    markBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willSave = !savedCommands.includes(item.name);
      if (willSave) {
        savedCommands.push(item.name);
      } else {
        savedCommands = savedCommands.filter((n) => n !== item.name);
      }
      localStorage.setItem("hilal_python_saved", JSON.stringify(savedCommands));
      card.classList.toggle("memorized", willSave);
      markBtn.classList.toggle("done", willSave);
      markBtn.textContent = willSave ? "✓ محفوظ" : "تم الحفظ";
      updateProgress();
    });

    grid.appendChild(card);
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCards();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCards();
});

/* ================= الاختبار السريع ================= */
let quizQuestions = [];
let qIndex = 0;
let score = 0;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizScoreBadge = document.getElementById("quizScoreBadge");
const quizCounter = document.getElementById("quizCounter");
const quizProgressFill = document.getElementById("quizProgressFill");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const showResultBtn = document.getElementById("showResultBtn");
const restartQuizBtn = document.getElementById("restartQuizBtn");

function startQuiz() {
  quizQuestions = shuffle(baseQuizQuestions).map((q) => ({
    ...q,
    options: shuffle(q.options)
  }));
  qIndex = 0;
  score = 0;
  quizScoreBadge.textContent = "النقاط: 0";
  loadQuestion();
}

function loadQuestion() {
  const current = quizQuestions[qIndex];
  quizCounter.textContent = `السؤال ${qIndex + 1} من ${quizQuestions.length}`;
  quizProgressFill.style.width = `${Math.round((qIndex / quizQuestions.length) * 100)}%`;
  quizQuestion.textContent = `${qIndex + 1}. ${current.q}`;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  nextQuestionBtn.classList.add("hidden");
  showResultBtn.classList.add("hidden");
  restartQuizBtn.classList.add("hidden");

  current.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(btn, opt, current.answer));
    quizOptions.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, choice, correct) {
  document.querySelectorAll(".quiz-opt").forEach((b) => (b.disabled = true));
  if (choice === correct) {
    selectedBtn.classList.add("correct");
    score++;
    quizFeedback.textContent = "🎉 إجابة رائعة وصحيحة!";
    quizFeedback.style.color = "var(--accent)";
  } else {
    selectedBtn.classList.add("wrong");
    document.querySelectorAll(".quiz-opt").forEach((b) => {
      if (b.textContent === correct) b.classList.add("correct");
    });
    quizFeedback.textContent = `ليس تماماً، الإجابة الصحيحة هي: ${correct}`;
    quizFeedback.style.color = "var(--danger)";
  }
  quizScoreBadge.textContent = `النقاط: ${score}`;

  if (qIndex < quizQuestions.length - 1) {
    nextQuestionBtn.classList.remove("hidden");
  } else {
    quizProgressFill.style.width = "100%";
    showResultBtn.classList.remove("hidden");
  }
}

nextQuestionBtn.addEventListener("click", () => {
  qIndex++;
  loadQuestion();
});

showResultBtn.addEventListener("click", () => {
  quizQuestion.textContent = `انتهى التحدي! نتيجتك النهائية: ${score} من ${quizQuestions.length} 🌟`;
  quizOptions.innerHTML = "";
  quizFeedback.textContent =
    score === quizQuestions.length
      ? "🏆 أداء مذهل! حصلت على العلامة الكاملة."
      : "عمل رائع! أعد التحدي لتحصل على العلامة الكاملة.";
  quizFeedback.style.color = "var(--text-muted)";
  showResultBtn.classList.add("hidden");
  restartQuizBtn.classList.remove("hidden");
});

restartQuizBtn.addEventListener("click", startQuiz);

updateProgress();
renderCards();
startQuiz();