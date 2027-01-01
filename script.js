const commands = [
  {
    name: "print",
    role: "طباعة",
    desc: "تطبع نصاً أو نتيجة على الشاشة.",
    example: 'print("مرحباً يا بطل!")'
  },
  {
    name: "input",
    role: "إدخال",
    desc: "تأخذ معلومة يكتبها المستخدم من لوحة المفاتيح.",
    example: 'name = input("ما اسمك؟ ")\nprint("أهلاً", name)'
  },
  {
    name: "for",
    role: "تكرار",
    desc: "تكرر تنفيذ الأوامر لعدد محدد من العناصر.",
    example: 'for i in range(3):\n    print("بايثون")'
  },
  {
    name: "and",
    role: "شرط مركب",
    desc: "تربط شرطين؛ يجب أن يتحقق كلاهما معاً.",
    example: 'if age >= 8 and has_pc:\n    print("يمكنك البدء")'
  },
  {
    name: "range",
    role: "سلسلة أرقام",
    desc: "تُنشئ تسلسلاً من الأرقام (تُستخدم كثيراً مع for).",
    example: 'for num in range(1, 6):\n    print(num)'
  }
];

const grid = document.getElementById("cardsGrid");

commands.forEach((item) => {
  const card = document.createElement("article");
  card.className = "cmd-card";
  card.innerHTML = `
    <div class="cmd-head">
      <code class="cmd-name">${item.name}</code>
      <span class="tag">${item.role}</span>
    </div>
    <p class="cmd-desc">${item.desc}</p>
    <pre class="cmd-example">${item.example}</pre>
  `;
  card.addEventListener("click", () => card.classList.toggle("open"));
  grid.appendChild(card);
});