// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Navbar scroll + mobile toggle =====
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll(
  ".section-head, .card, .platform-text, .platform-visual, .stat, .contact-form"
);
revealEls.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => io.observe(el));

// ===== Animated counters =====
const counters = document.querySelectorAll(".stat strong[data-count]");
const counterIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "+";
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const tick = () => {
        cur = Math.min(target, cur + step);
        el.textContent = cur + suffix;
        if (cur < target) requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
counters.forEach((c) => counterIO.observe(c));

// ===== Contact form =====
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formNote").hidden = false;
  contactForm.reset();
});

// ===== Particle / circuit background =====
(function particles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let w, h, dots;
  const COUNT = 70;
  const colors = ["#22d3ee", "#4f7dff", "#a855f7"];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    dots = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      c: colors[(Math.random() * colors.length) | 0],
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = d.c;
      ctx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const o = dots[j];
        const dist = Math.hypot(d.x - o.x, d.y - o.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(o.x, o.y);
          ctx.strokeStyle = "rgba(79,125,255," + (1 - dist / 130) * 0.25 + ")";
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ===== AI Assistant (NEXY) =====
(function assistant() {
  const fab = document.getElementById("assistantFab");
  const panel = document.getElementById("assistant");
  const close = document.getElementById("assistantClose");
  const body = document.getElementById("assistantBody");
  const form = document.getElementById("assistantForm");
  const input = document.getElementById("assistantText");
  const suggestions = document.getElementById("assistantSuggestions");

  const chips = [
    "What does NEXYARA do?",
    "Tell me about your services",
    "Pricing & plans",
    "Book a demo",
  ];

  const knowledge = [
    {
      k: ["what", "do", "about", "who", "nexyara"],
      a: "NEXYARA AI Enterprise builds autonomous, secure, and scalable AI systems — from predictive analytics to fully autonomous agents. Our motto: Intelligent Solutions. Limitless Future. 🚀",
    },
    {
      k: ["service", "solution", "offer", "capab", "product"],
      a: "We offer 6 core capabilities:\n◈ Autonomous Agents\n⬡ Predictive Analytics\n◎ Neural Search\n⬢ Secure MLOps\n✦ Generative Studio\n⟁ Edge Intelligence\nWhich one interests you?",
    },
    {
      k: ["price", "pricing", "cost", "plan", "quote"],
      a: "Pricing is tailored to scale — from startup pilots to enterprise deployments. Share your use case via the contact form and our team will send a custom quote within 24h.",
    },
    {
      k: ["demo", "book", "trial", "start", "contact", "sales", "reach"],
      a: "Love it! Scroll to the Contact section or click 'Request a Demo' at the top — our AI team responds within 24 hours. Want me to take you there?",
    },
    {
      k: ["secure", "security", "encrypt", "privacy", "safe", "govern"],
      a: "Security is core: quantum-resistant encryption, full audit trails, explainability, and governance baked into every model pipeline. 🔒",
    },
    {
      k: ["agent", "autonomous", "automat"],
      a: "Our Autonomous Agents reason, plan, and execute complex workflows end-to-end — currently powering 1,284+ active enterprise workflows.",
    },
    {
      k: ["hi", "hello", "hey", "greet"],
      a: "Hey! I'm NEXY, your AI guide to NEXYARA. Ask me about our platform, services, security, or book a demo. ✨",
    },
    {
      k: ["thank", "thanks", "cool", "awesome", "great"],
      a: "Anytime! Building your limitless future is what we do. 🌌 Anything else?",
    },
  ];

  function reply(text) {
    const t = text.toLowerCase();
    let best = null,
      score = 0;
    knowledge.forEach((item) => {
      const s = item.k.reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
      if (s > score) {
        score = s;
        best = item;
      }
    });
    return best && score > 0
      ? best.a
      : "Great question! I can help with NEXYARA's services, platform, security, pricing, or booking a demo. Could you rephrase or pick a topic below?";
  }

  function addMsg(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function botTyping() {
    const t = document.createElement("div");
    t.className = "typing";
    t.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(t);
    body.scrollTop = body.scrollHeight;
    return t;
  }

  function botReply(text) {
    const t = botTyping();
    setTimeout(() => {
      t.remove();
      addMsg(reply(text), "bot");
    }, 650 + Math.random() * 500);
  }

  function renderChips() {
    suggestions.innerHTML = "";
    chips.forEach((c) => {
      const b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.textContent = c;
      b.addEventListener("click", () => {
        addMsg(c, "user");
        botReply(c);
      });
      suggestions.appendChild(b);
    });
  }

  let greeted = false;
  function open() {
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    fab.style.display = "none";
    if (!greeted) {
      greeted = true;
      setTimeout(
        () =>
          addMsg(
            "Hi, I'm NEXY 🤖 — your AI assistant. How can I help you explore NEXYARA today?",
            "bot"
          ),
        300
      );
    }
    input.focus();
  }
  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    fab.style.display = "flex";
  }

  fab.addEventListener("click", open);
  close.addEventListener("click", closePanel);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    addMsg(val, "user");
    input.value = "";
    botReply(val);
  });

  renderChips();
})();
