// password.js - Password generation and analysis (Matrix theme)
(function () {
  const dom = (id) => document.getElementById(id);

  // Character sets
  const CHARSETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    numbers: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{}|;:,.<>/?",
  };

  const ATTACK_CONTEXTS = ["online", "sha256", "bcrypt", "argon2id", "quantum"];

  // Attack rate presets (guesses per second). "grover" marks the quantum row.
  const ATTACK_PRESETS = {
    online: [
      { key: "attacker.cpu", rate: 1 },
      { key: "attacker.gpu", rate: 10 },
      { key: "attacker.cloud", rate: 1000 },
      { key: "attacker.quantum", rate: "grover", refRate: 1000 },
    ],
    sha256: [
      { key: "attacker.cpu", rate: 2e8 },
      { key: "attacker.gpu", rate: 8e10 },
      { key: "attacker.cloud", rate: 1e13 },
      { key: "attacker.quantum", rate: "grover", refRate: 1e13 },
    ],
    bcrypt: [
      { key: "attacker.cpu", rate: 2000 },
      { key: "attacker.gpu", rate: 1e5 },
      { key: "attacker.cloud", rate: 2e6 },
      { key: "attacker.quantum", rate: "grover", refRate: 2e6 },
    ],
    argon2id: [
      { key: "attacker.cpu", rate: 350 },
      { key: "attacker.gpu", rate: 1000 },
      { key: "attacker.cloud", rate: 5000 },
      { key: "attacker.quantum", rate: "grover", refRate: 5000 },
    ],
    quantum: [{ key: "attacker.quantum", rate: "grover", refRate: 1e13 }],
  };

  const cryptoObj = typeof crypto !== "undefined" ? crypto : undefined;

  // Unbiased random index using rejection sampling (32-bit buffer).
  // Falls back to Math.random only if WebCrypto is unavailable.
  function secureRandomIndex(max) {
    if (max <= 0) return 0;
    if (!cryptoObj || !cryptoObj.getRandomValues) {
      return Math.floor(Math.random() * max);
    }
    const UINT32_MAX = 0xffffffff;
    const limit = Math.floor((UINT32_MAX + 1) / max) * max;
    const buf = new Uint32Array(1);
    let value;
    do {
      cryptoObj.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % max;
  }

  function buildCharset(opts) {
    let chars = "";
    if (opts.lower) chars += CHARSETS.lower;
    if (opts.upper) chars += CHARSETS.upper;
    if (opts.numbers) chars += CHARSETS.numbers;
    if (opts.symbols) chars += CHARSETS.symbols;
    return chars;
  }

  function generatePassword(length, opts) {
    const chars = buildCharset(opts);
    if (!chars) return "";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += chars[secureRandomIndex(chars.length)];
    }
    return password;
  }

  function generatePassphrase(wordCount) {
    const list = window.WORDLIST;
    if (!list || !list.length) return "";
    const sep = "-";
    const words = [];
    for (let i = 0; i < wordCount; i++) {
      words.push(list[secureRandomIndex(list.length)]);
    }
    return words.join(sep);
  }

  // Entropy (bits) = length * log2(alphabetSize)
  function calcEntropy(alphabetSize, length) {
    if (alphabetSize <= 1 || length <= 0) return 0;
    return Math.log2(alphabetSize) * length;
  }

  // Crack-time uses entropy, not BigInt combos, to avoid overflow.
  // time = 2^entropy / rate (in seconds). For Grover, effective entropy is halved.
  function calcCrackTimeFromEntropy(entropy, rate, isQuantum) {
    if (!rate || rate <= 0) return Infinity;
    const effective = isQuantum ? entropy / 2 : entropy;
    // 2^effective / rate = 2^(effective - log2(rate))
    const expo = effective - Math.log2(rate);
    if (expo > 1023) return Infinity;
    return Math.pow(2, expo);
  }

  // Time formatter with localization.
  function formatTime(seconds, lang) {
    const T = (window.I18N && window.I18N[lang]) || {};
    const units = {
      en: {
        inst: "instant",
        lt1s: "< 1 sec",
        lt1m: "< 1 min",
        sec: "sec",
        min: "min",
        hours: "hours",
        days: "days",
        years: "years",
        K: "K years",
        M: "M years",
        B: "B years",
        inf: "> 1T years (heat-death safe)",
      },
      fr: {
        inst: "instantané",
        lt1s: "< 1 s",
        lt1m: "< 1 min",
        sec: "s",
        min: "min",
        hours: "heures",
        days: "jours",
        years: "ans",
        K: "K ans",
        M: "M ans",
        B: "Md ans",
        inf: "> 1000 Md ans (survit à la mort thermique)",
      },
    };
    const u = units[lang] || units.en;
    if (!isFinite(seconds)) return u.inf;
    if (seconds < 0.001) return u.inst;
    if (seconds < 1) return u.lt1s;
    if (seconds < 60) return u.lt1m;
    const years = seconds / 31536000;
    if (years > 1e12) return u.inf;
    if (years > 1e9) return `${(years / 1e9).toFixed(1)} ${u.B}`;
    if (years > 1e6) return `${(years / 1e6).toFixed(1)} ${u.M}`;
    if (years >= 1000) return `${(years / 1000).toFixed(1)} ${u.K}`;
    if (years >= 1) return `${Math.floor(years).toLocaleString()} ${u.years}`;
    const days = seconds / 86400;
    if (days >= 1) return `${Math.floor(days)} ${u.days}`;
    const hours = seconds / 3600;
    if (hours >= 1) return `${Math.floor(hours)} ${u.hours}`;
    const minutes = seconds / 60;
    return `${Math.floor(minutes)} ${u.min}`;
  }

  // Number formatter (handles BigInt).
  function formatNumber(n) {
    if (typeof n === "bigint") {
      const s = n.toString();
      if (s.length > 15) return `10^${s.length - 1}`;
      return Number(n).toLocaleString();
    }
    if (!isFinite(n)) return "∞";
    if (n > 1e15) return `10^${Math.floor(Math.log10(n))}`;
    if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`;
    if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
    return n.toLocaleString();
  }

  function categorizeStrength(entropy, quantumYears, lang) {
    const I18N = (window.I18N && window.I18N[lang]) || {};
    if (entropy < 40) {
      return { label: I18N["strength.weak"] || "VULNERABLE", color: "#ff4040", width: 20, key: "weak" };
    }
    if (entropy < 60) {
      return { label: I18N["strength.fair"] || "MODERATE", color: "#ffff00", width: 40, key: "fair" };
    }
    if (entropy < 80) {
      return { label: I18N["strength.strong"] || "SECURE", color: "#00ff41", width: 70, key: "strong" };
    }
    if (quantumYears > 1000) {
      return { label: I18N["strength.quantum"] || "QUANTUM_RESISTANT", color: "#00ffff", width: 100, key: "quantum" };
    }
    return { label: I18N["strength.good"] || "GOOD", color: "#00ff41", width: 85, key: "good" };
  }

  function getAttackContext() {
    const el = dom("attackContextValue");
    return el ? el.value : "online";
  }
  function setAttackContext(context) {
    const input = dom("attackContextValue");
    const display = dom("attackContextDisplay");
    const lang = window.currentLang || "en";
    if (input) input.value = context;
    if (display) {
      display.textContent =
        (window.I18N[lang] && window.I18N[lang][`attack.${context}`]) || context;
    }
  }
  function navigateContext(direction) {
    const cur = getAttackContext();
    const idx = ATTACK_CONTEXTS.indexOf(cur);
    let next;
    if (direction === "prev") {
      next = idx <= 0 ? ATTACK_CONTEXTS.length - 1 : idx - 1;
    } else {
      next = idx >= ATTACK_CONTEXTS.length - 1 ? 0 : idx + 1;
    }
    setAttackContext(ATTACK_CONTEXTS[next]);
    if (hasOutput()) render();
  }

  function getMode() {
    const active = document.querySelector(".mode-btn.active");
    return active ? active.dataset.mode : "random";
  }
  function setMode(mode) {
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
    dom("randomOptions").classList.toggle("hidden", mode !== "random");
    dom("passphraseOptions").classList.toggle("hidden", mode !== "passphrase");
    const lang = window.currentLang || "en";
    const label = dom("generateBtnLabel");
    if (label) {
      const key = mode === "passphrase" ? "btn.generate.phrase" : "btn.generate";
      label.textContent = (window.I18N[lang] && window.I18N[lang][key]) || label.textContent;
    }
  }

  function hasOutput() {
    const s = dom("outputSection");
    return s && !s.classList.contains("hidden");
  }

  function hideOutput() {
    dom("outputSection").classList.add("hidden");
    dom("nerdContent").classList.add("hidden");
    dom("nerdEmpty").classList.remove("hidden");
  }

  function showToast(msg) {
    const t = dom("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 1600);
  }

  // Main: generate new + render, OR re-render existing with current password
  function generate() {
    const mode = getMode();
    let password;
    let alphabetSize;
    let length;

    if (mode === "passphrase") {
      const wc = Math.max(3, Math.min(12, parseInt(dom("wordsCount").value) || 6));
      password = generatePassphrase(wc);
      alphabetSize = (window.WORDLIST || []).length;
      length = wc;
    } else {
      const lang = window.currentLang || "en";
      const I18N = window.I18N[lang] || {};
      const opts = {
        lower: dom("useLower").checked,
        upper: dom("useUpper").checked,
        numbers: dom("useNumbers").checked,
        symbols: dom("useSymbols").checked,
      };
      if (!opts.lower && !opts.upper && !opts.numbers && !opts.symbols) {
        hideOutput();
        dom("tip").textContent =
          I18N["tip.none"] || "[ERROR] Select at least one character type.";
        return;
      }
      length = Math.max(8, Math.min(64, parseInt(dom("length").value) || 16));
      password = generatePassword(length, opts);
      alphabetSize = buildCharset(opts).length;
    }

    if (!password) return;
    dom("password").dataset.value = password;
    dom("password").value = password;
    render(alphabetSize, length, mode);
  }

  function render(alphabetSize, length, mode) {
    const lang = window.currentLang || "en";
    const I18N = window.I18N[lang] || {};
    const context = getAttackContext();
    const existing = dom("password").dataset.value;

    // If called as re-render (no args), derive from the existing password and current mode.
    if (alphabetSize === undefined) {
      if (!existing) return;
      mode = getMode();
      if (mode === "passphrase") {
        alphabetSize = (window.WORDLIST || []).length;
        length = existing.split("-").length;
      } else {
        // Re-derive alphabet from current checkbox state
        const opts = {
          lower: dom("useLower").checked,
          upper: dom("useUpper").checked,
          numbers: dom("useNumbers").checked,
          symbols: dom("useSymbols").checked,
        };
        alphabetSize = buildCharset(opts).length || 26;
        length = existing.length;
      }
    }

    const entropy = calcEntropy(alphabetSize, length);
    const bigA = typeof BigInt === "function" ? BigInt(alphabetSize) : null;
    const combinations =
      bigA && length <= 10000 ? bigA ** BigInt(length) : Math.pow(alphabetSize, length);

    dom("nerd-entropy").textContent = entropy.toFixed(2);
    dom("nerd-combos").textContent = formatNumber(combinations);
    dom("nerd-charset").textContent = alphabetSize.toLocaleString();
    dom("nerd-example").textContent =
      existing.slice(0, 32) + (existing.length > 32 ? "..." : "");

    const presets = ATTACK_PRESETS[context] || ATTACK_PRESETS.sha256;
    let quantumYears = 0;
    let tableHTML = "";
    presets.forEach((preset) => {
      const isQuantum = preset.rate === "grover";
      const rate = isQuantum ? preset.refRate || 1e12 : preset.rate;
      const seconds = calcCrackTimeFromEntropy(entropy, rate, isQuantum);
      if (isQuantum) quantumYears = seconds / 31536000;
      const rateDisplay = isQuantum
        ? `<span class="text-matrix-cyan">GROVER</span>`
        : `${formatNumber(preset.rate)}/s`;
      const timeCls = isQuantum ? "text-matrix-cyan" : "";
      tableHTML += `
        <tr>
          <td class="font-mono">${I18N[preset.key] || preset.key}</td>
          <td class="font-mono">${rateDisplay}</td>
          <td class="font-mono ${timeCls}">${formatTime(seconds, lang)}</td>
        </tr>`;
    });
    dom("crackTable").innerHTML = tableHTML;

    const strength = categorizeStrength(entropy, quantumYears, lang);
    dom("strengthLabel").textContent = `${strength.label} (${entropy.toFixed(1)} ${I18N["bits"] || "bits"})`;
    dom("strengthLabel").style.color = strength.color;
    dom("bar-inner").style.width = strength.width + "%";
    dom("bar-inner").style.backgroundColor = strength.color;

    dom("outputSection").classList.remove("hidden");
    dom("nerdContent").classList.remove("hidden");
    dom("nerdEmpty").classList.add("hidden");

    // Tip priority: mode-specific warnings → context tip → default
    let tip;
    if (strength.key === "weak") {
      tip = I18N["tip.weak"];
    } else if (strength.key === "quantum") {
      tip = I18N["tip.quantum"];
    } else {
      tip = I18N[`tip.context.${context}`] || I18N["tip.ok"];
    }
    dom("tip").textContent = tip || "";
  }

  document.addEventListener("DOMContentLoaded", function () {
    setAttackContext("online");
    setMode("random");

    // Context arrows
    const prev = dom("prevContext");
    const next = dom("nextContext");
    if (prev) prev.addEventListener("click", () => navigateContext("prev"));
    if (next) next.addEventListener("click", () => navigateContext("next"));

    // Mode toggle
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMode(btn.dataset.mode);
        hideOutput();
      });
    });

    // Generate
    const genBtn = dom("generateBtn");
    if (genBtn) genBtn.addEventListener("click", generate);

    // Length slider ↔ number input sync
    const lenRange = dom("lengthRange");
    const lenInput = dom("length");
    const lenDisplay = dom("lengthValue");
    function syncLength(src) {
      const v = Math.max(8, Math.min(64, parseInt(src.value) || 16));
      lenRange.value = v;
      lenInput.value = v;
      lenDisplay.textContent = v;
    }
    if (lenRange) lenRange.addEventListener("input", () => syncLength(lenRange));
    if (lenInput) lenInput.addEventListener("input", () => syncLength(lenInput));

    // Words slider ↔ number input sync
    const wRange = dom("wordsRange");
    const wInput = dom("wordsCount");
    const wDisplay = dom("wordsValue");
    function syncWords(src) {
      const v = Math.max(3, Math.min(12, parseInt(src.value) || 6));
      wRange.value = v;
      wInput.value = v;
      wDisplay.textContent = v;
    }
    if (wRange) wRange.addEventListener("input", () => syncWords(wRange));
    if (wInput) wInput.addEventListener("input", () => syncWords(wInput));

    // Hide output when any input changes (stale state)
    ["length", "lengthRange", "useLower", "useUpper", "useNumbers", "useSymbols", "wordsCount", "wordsRange"].forEach(
      (id) => {
        const el = dom(id);
        if (el) el.addEventListener("change", hideOutput);
      }
    );

    // Copy
    const copyBtn = dom("copyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const field = dom("password");
        const value = field.dataset.value || field.value;
        const done = () => {
          copyBtn.classList.add("copied");
          copyBtn.innerHTML = '<i class="fas fa-check"></i>';
          const lang = window.currentLang || "en";
          showToast((window.I18N[lang] && window.I18N[lang]["btn.copied"]) || "COPIED");
          setTimeout(() => {
            copyBtn.classList.remove("copied");
            copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
          }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done).catch(() => {
            field.type = "text";
            field.select();
            try { document.execCommand("copy"); done(); } catch (e) {}
          });
        } else {
          field.type = "text";
          field.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
        }
      });
    }

    // Show/hide password
    const eye = dom("toggleVisibility");
    if (eye) {
      eye.addEventListener("click", () => {
        const field = dom("password");
        const hidden = field.type === "password";
        field.type = hidden ? "text" : "password";
        eye.innerHTML = hidden
          ? '<i class="fas fa-eye-slash"></i>'
          : '<i class="fas fa-eye"></i>';
      });
    }

    // Language
    const langSwitcher = dom("langSwitcher");
    if (langSwitcher) {
      langSwitcher.value = window.currentLang || "en";
      langSwitcher.addEventListener("change", (e) => {
        window.translateUI(e.target.value);
        setAttackContext(getAttackContext());
        setMode(getMode());
        if (hasOutput()) render();
      });
    }

    window.translateUI(window.currentLang || "en");
  });
})();
