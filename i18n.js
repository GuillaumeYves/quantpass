window.I18N = {
  en: {
    // Main
    "main-title": "QUANTPASS",

    // Terminal bar
    "term.prompt": "root@superuser",

    // Headers
    "header.build": "// BUILD YOUR PASSWORD",
    "header.nerds": "// STATS FOR NERDS",
    "header.quantum": "// HARD TRUTH: QUANTUM COMPUTERS & CYBERSECURITY",

    // Labels
    "label.attackcontext": "> ATTACK CONTEXT:",
    "label.mode": "> MODE:",
    "label.length": "> LENGTH:",
    "label.words": "> WORDS:",
    "label.lowercase": "[a-z] LOWERCASE",
    "label.uppercase": "[A-Z] UPPERCASE",
    "label.numbers": "[0-9] NUMBERS",
    "label.symbols": "[!@#] SYMBOLS",
    "label.entropy": "ENTROPY:",
    "label.combos": "COMBINATIONS:",
    "label.charset": "CHARSET SIZE:",
    "label.example": "PREVIEW:",

    // Mode
    "mode.random": "RANDOM",
    "mode.passphrase": "PASSPHRASE",

    // Buttons
    "btn.generate": "EXECUTE: GENERATE PASSWORD",
    "btn.generate.phrase": "EXECUTE: GENERATE PASSPHRASE",
    "btn.copied": "COPIED",

    // Attack contexts
    "attack.online": "Online (rate-limited)",
    "attack.sha256": "Offline SHA-1/SHA-256",
    "attack.bcrypt": "Offline bcrypt",
    "attack.argon2id": "Offline Argon2id",
    "attack.quantum": "Quantum (Grover's Algorithm)",

    // Table headers
    "th.attacker": "ATTACKER",
    "th.guesses": "RATE",
    "th.timecrack": "TIME",

    // Attacker names
    "attacker.cpu": "CPU_LEGACY",
    "attacker.gpu": "GPU_MODERN",
    "attacker.cloud": "CLOUD_CLUSTER",
    "attacker.quantum": "QUANTUM_COMPUTER",

    // Strength labels
    "strength.weak": "VULNERABLE",
    "strength.fair": "MODERATE",
    "strength.strong": "SECURE",
    "strength.good": "GOOD (extend for quantum safety)",
    "strength.quantum": "QUANTUM_RESISTANT",

    // Tips
    "tip.none": "[ERROR] Select at least one character type.",
    "tip.weak": "[WARN] Increase length and character diversity.",
    "tip.quantum": "[OK] Password should resist known quantum attacks.",
    "tip.ok": "[INFO] For quantum safety: >100 bits entropy or 20+ chars.",
    "tip.context.online":
      "[INFO] Online attacks are rate-limited by the server. Enable MFA.",
    "tip.context.sha256":
      "[WARN] Fast hashes (SHA-1/SHA-256) need very strong passwords.",
    "tip.context.bcrypt":
      "[INFO] bcrypt is slow by design. Prioritize length over symbols.",
    "tip.context.argon2id":
      "[INFO] Argon2id is memory-hard (OWASP recommended). Length matters most.",
    "tip.context.quantum":
      "[WARN] Grover halves effective entropy. Use 20+ characters.",

    // Misc
    bits: "bits",
    nerdempty: "> Awaiting password generation...",
    "footer.opensource": "Created by",
    "footer.disclaimer":
      "This tool measures password entropy only and is meant for educational purposes. Generated passwords enhance your protection, but real security requires MFA, proper hashing (Argon2id), salting, and regular audits. Threats evolve as fast as technology — stay informed, stay paranoid.",

    // Quantum card
    "quantum.currentstate": "WHERE_WE_ARE",
    "quantum.nisq":
      "As of Q2 2026, the leading NISQ machines (IBM Condor ≈1,121 qubits, Atom Computing ≈1,180, IBM Heron r2) remain noisy. Google Willow (Dec 2024) crossed the error-correction threshold; Microsoft's Majorana 1 (Feb 2025) demoed 8 topological qubits. None can yet break RSA-2048 or AES-128.",
    "quantum.projection":
      "GRI 2024 Quantum Threat Timeline (32 experts): 5–14% chance of a CRQC by 2029, 19–34% by 2034, ~79% by 2044. Hardware bar is dropping fast: Gidney 2019 estimated ~20M noisy qubits to factor RSA-2048; Gidney's May 2025 paper cut that to under 1 million.",
    "quantum.whycare": "WHY_IT_MATTERS",
    "quantum.harvestlabel": "HARVEST_NOW_DECRYPT_LATER:",
    "quantum.harvest":
      "Nation-state adversaries are already hoarding encrypted VPN, TLS and email traffic. Any data that must stay secret past 2035 is at risk today.",
    "quantum.pqclabel": "PQC_STANDARDS:",
    "quantum.pqc":
      "NIST finalized FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) in Aug 2024, and selected HQC as a backup KEM in March 2025. Apple iMessage PQ3, Signal PQXDH, Chrome X25519MLKEM768 and Cloudflare TLS all shipped PQ hybrids in 2024–2025.",
    "quantum.prep": "ACTION_REQUIRED",
    "quantum.timeline":
      "NIST IR 8547 (Nov 2024 draft): RSA-2048 / ECC P-256 deprecated by 2030, disallowed by 2035. Inventory crypto dependencies NOW, pilot hybrid PQ-TLS in 2026, finish migration before 2035.",
    "quantum.takeaway":
      "For your passwords: length beats complexity. A 20+ character password or a 6-word Diceware passphrase already resists Grover. Use a password manager, enable MFA (preferably FIDO2/passkeys), and never reuse.",

    // Links (labels)
    "link.nisq": "Wikipedia: NISQ Era",
    "link.gri": "Global Risk Institute timeline",
    "link.hndl": "Wikipedia: Harvest-Now-Decrypt-Later",
    "link.nist": "NIST PQC Project",
    "link.ncsc": "NCSC PQC migration guidance",
    "link.owasp": "OWASP Password Cheat Sheet",
  },

  fr: {
    // Main
    "main-title": "QUANTPASS",

    // Terminal bar
    "term.prompt": "root@superutilisateur",

    // Headers
    "header.build": "// CRÉEZ VOTRE MOT DE PASSE",
    "header.nerds": "// STATISTIQUES DÉTAILLÉES",
    "header.quantum": "// LA VÉRITÉ : ORDINATEURS QUANTIQUES & CYBERSÉCURITÉ",

    // Labels
    "label.attackcontext": "> CONTEXTE D'ATTAQUE :",
    "label.mode": "> MODE :",
    "label.length": "> LONGUEUR :",
    "label.words": "> NB. MOTS :",
    "label.lowercase": "[a-z] MINUSCULES",
    "label.uppercase": "[A-Z] MAJUSCULES",
    "label.numbers": "[0-9] CHIFFRES",
    "label.symbols": "[!@#] SYMBOLES",
    "label.entropy": "ENTROPIE :",
    "label.combos": "COMBINAISONS :",
    "label.charset": "TAILLE ALPHABET :",
    "label.example": "APERÇU :",

    // Mode
    "mode.random": "ALÉATOIRE",
    "mode.passphrase": "PHRASE DE PASSE",

    // Buttons
    "btn.generate": "EXÉCUTER : GÉNÉRER MOT DE PASSE",
    "btn.generate.phrase": "EXÉCUTER : GÉNÉRER PHRASE DE PASSE",
    "btn.copied": "COPIÉ",

    // Attack contexts
    "attack.online": "En ligne (limité)",
    "attack.sha256": "Hors ligne SHA-1/SHA-256",
    "attack.bcrypt": "Hors ligne bcrypt",
    "attack.argon2id": "Hors ligne Argon2id",
    "attack.quantum": "Quantique (algorithme de Grover)",

    // Table headers
    "th.attacker": "ATTAQUANT",
    "th.guesses": "DÉBIT",
    "th.timecrack": "TEMPS",

    // Attacker names
    "attacker.cpu": "CPU_ANCIEN",
    "attacker.gpu": "GPU_MODERNE",
    "attacker.cloud": "CLUSTER_CLOUD",
    "attacker.quantum": "ORDINATEUR_QUANTIQUE",

    // Strength labels
    "strength.weak": "VULNÉRABLE",
    "strength.fair": "MODÉRÉ",
    "strength.strong": "SÉCURISÉ",
    "strength.good": "BON (allonger pour sécurité quantique)",
    "strength.quantum": "RÉSISTANT_QUANTIQUE",

    // Tips
    "tip.none": "[ERREUR] Sélectionnez au moins un type de caractère.",
    "tip.weak": "[ATTENTION] Augmentez la longueur et la diversité.",
    "tip.quantum":
      "[OK] Ce mot de passe devrait résister aux attaques quantiques connues.",
    "tip.ok":
      "[INFO] Pour la sécurité quantique : >100 bits d'entropie ou 20+ caractères.",
    "tip.context.online":
      "[INFO] Les attaques en ligne sont limitées par le serveur. Activez la MFA.",
    "tip.context.sha256":
      "[ATTENTION] Les hashs rapides (SHA-1/SHA-256) exigent des mots de passe très forts.",
    "tip.context.bcrypt":
      "[INFO] bcrypt est lent par conception. Privilégiez la longueur aux symboles.",
    "tip.context.argon2id":
      "[INFO] Argon2id est memory-hard (recommandé OWASP). La longueur prime.",
    "tip.context.quantum":
      "[ATTENTION] Grover divise l'entropie effective par 2. Utilisez 20+ caractères.",

    // Misc
    bits: "bits",
    nerdempty: "> En attente de génération...",
    "footer.opensource": "Créé par",
    "footer.disclaimer":
      "Cet outil mesure uniquement l'entropie et est destiné à un usage pédagogique. Les mots de passe générés renforcent votre protection, mais la vraie sécurité exige la MFA, un hachage adapté (Argon2id), du salage et des audits réguliers. Les menaces évoluent au rythme de la technologie — restez informés, restez paranoïaques.",

    // Quantum card
    "quantum.currentstate": "OÙ_EN_SOMMES_NOUS",
    "quantum.nisq":
      "Au 2ᵉ trimestre 2026, les meilleures machines NISQ (IBM Condor ≈1 121 qubits, Atom Computing ≈1 180, IBM Heron r2) restent bruitées. Google Willow (déc. 2024) a franchi le seuil de correction d'erreurs ; Majorana 1 de Microsoft (fév. 2025) a démontré 8 qubits topologiques. Aucune ne peut encore casser RSA-2048 ni AES-128.",
    "quantum.projection":
      "Chronologie GRI 2024 (32 experts) : 5–14 % de probabilité d'un CRQC d'ici 2029, 19–34 % d'ici 2034, ~79 % d'ici 2044. La barre matérielle baisse vite : Gidney 2019 estimait ~20 M de qubits bruités pour factoriser RSA-2048 ; le papier de Gidney (mai 2025) est descendu à moins d'un million.",
    "quantum.whycare": "POURQUOI_C'EST_IMPORTANT",
    "quantum.harvestlabel": "HARVEST_NOW_DECRYPT_LATER :",
    "quantum.harvest":
      "Des adversaires étatiques stockent déjà du trafic VPN, TLS et e-mail chiffré. Toute donnée qui doit rester secrète au-delà de 2035 est menacée dès aujourd'hui.",
    "quantum.pqclabel": "STANDARDS_PQC :",
    "quantum.pqc":
      "Le NIST a finalisé FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) et FIPS 205 (SLH-DSA) en août 2024, puis retenu HQC comme KEM de secours en mars 2025. Apple iMessage PQ3, Signal PQXDH, Chrome X25519MLKEM768 et Cloudflare TLS ont déployé des hybrides PQ en 2024–2025.",
    "quantum.prep": "ACTION_REQUISE",
    "quantum.timeline":
      "NIST IR 8547 (projet nov. 2024) : RSA-2048 / ECC P-256 dépréciés d'ici 2030, interdits d'ici 2035. Inventoriez vos dépendances crypto DÈS MAINTENANT, pilotez du PQ-TLS hybride en 2026, finalisez la migration avant 2035.",
    "quantum.takeaway":
      "Pour vos mots de passe : la longueur bat la complexité. 20+ caractères ou une phrase Diceware de 6 mots résistent déjà à Grover. Utilisez un gestionnaire, activez la MFA (idéalement FIDO2/passkeys), et ne réutilisez jamais.",

    // Links (labels)
    "link.nisq": "Wikipédia : Ère NISQ",
    "link.gri": "Chronologie Global Risk Institute",
    "link.hndl": "Wikipédia : Harvest-Now-Decrypt-Later",
    "link.nist": "Projet PQC du NIST",
    "link.ncsc": "Guide de migration PQC du NCSC",
    "link.owasp": "OWASP Password Cheat Sheet",
  },
};

// Detect browser language on first load
(function () {
  try {
    const stored = localStorage.getItem("pwgen.lang");
    if (stored && window.I18N[stored]) {
      window.currentLang = stored;
      return;
    }
  } catch (e) {}
  const nav = (navigator.language || navigator.userLanguage || "en").slice(0, 2);
  window.currentLang = window.I18N[nav] ? nav : "en";
})();

// Main translation function
window.translateUI = function (lang) {
  if (!window.I18N[lang]) lang = "en";
  window.currentLang = lang;
  try {
    localStorage.setItem("pwgen.lang", lang);
  } catch (e) {}

  // Translate all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = window.I18N[lang][key];
    if (typeof val === "string") {
      el.textContent = val;
      // Keep data-text (used by glitch pseudo-elements) in sync.
      if (el.hasAttribute("data-text")) el.setAttribute("data-text", val);
    }
  });

  // Tab title: brand + localized descriptor (keeps the glitch title short while
  // leaving the full name in the browser tab / bookmarks).
  const descriptor =
    lang === "fr" ? "Générateur de mots de passe post-quantique" : "Quantum-Ready Password Generator";
  document.title = `QuantPass — ${descriptor}`;
  document.documentElement.lang = lang;

  // Sync language switcher
  const sw = document.getElementById("langSwitcher");
  if (sw && sw.value !== lang) sw.value = lang;

  // Re-render dynamic pieces
  const attackContextDisplay = document.getElementById("attackContextDisplay");
  const attackContextValue = document.getElementById("attackContextValue");
  if (attackContextDisplay && attackContextValue) {
    attackContextDisplay.textContent =
      window.I18N[lang][`attack.${attackContextValue.value}`] ||
      attackContextValue.value;
  }
};

document.addEventListener("DOMContentLoaded", function () {
  window.translateUI(window.currentLang);
});
