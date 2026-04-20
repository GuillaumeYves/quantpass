# 🔒 QuantPass

---


## English

A client-side password generator that shows you **how long your password would actually take to crack** — across five attack scenarios, including a quantum computer.

No build step. No server. No tracking. Open the HTML file and it works.

### Why?

Most password tools show a colored bar and stop there. QuantPass gives real crack-time estimates (CPU, GPU, cloud cluster, quantum) and explains *why* those numbers matter — including a briefing on post-quantum cryptography and why long passwords already beat quantum attacks.

### Features

* **Two modes** — random characters (8–64 chars) or Diceware-style passphrases (3–12 words)
* **Cryptographically secure** — uses `crypto.getRandomValues()`, not `Math.random()`
* **Attack simulator** — five contexts: Online, SHA-256, bcrypt, Argon2id, Quantum (Grover's algorithm)
* **Entropy stats** — bits, combinations, charset size, per-attacker crack times
* **Quantum education panel** — current hardware state, NIST PQC standards, deprecation timeline, external links
* **EN / FR** — language toggle with browser auto-detection
* **No dependencies** — Tailwind, Font Awesome and the font are loaded from CDN; nothing to install

### Run locally

* Open `index.html` directly in your browser
* Or use a local server — e.g. the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code
* Or run `python3 -m http.server 8080` and open `http://localhost:8080`

### Security note

Everything runs in your browser — no password or data is ever sent anywhere. The tool measures entropy of the  *generation process* , not the specific characters produced. Real security also needs MFA, proper server-side hashing (Argon2id), and unique passwords everywhere.

### Author

Created by [Guillaume YVES](https://github.com/GuillaumeYves)

---

## Français

Un générateur de mots de passe entièrement côté client qui vous montre **combien de temps il faudrait réellement pour craquer votre mot de passe** — selon cinq scénarios d'attaque, dont un ordinateur quantique.

Pas de build. Pas de serveur. Pas de tracking. Ouvrez le fichier HTML, c'est tout.

### Pourquoi ?

La plupart des outils affichent une barre colorée et s'arrêtent là. QuantPass donne des temps de craquage réels (CPU, GPU, cluster cloud, quantique) et explique *pourquoi* ces chiffres comptent — avec un point sur la cryptographie post-quantique et pourquoi les mots de passe longs résistent déjà aux attaques quantiques.

### Fonctionnalités

* **Deux modes** — caractères aléatoires (8–64 caractères) ou phrases de passe Diceware (3–12 mots)
* **Aléatoire sécurisé** — utilise `crypto.getRandomValues()`, pas `Math.random()`
* **Simulateur d'attaque** — cinq contextes : En ligne, SHA-256, bcrypt, Argon2id, Quantique (algorithme de Grover)
* **Statistiques d'entropie** — bits, combinaisons, taille de l'alphabet, temps de craquage par attaquant
* **Panneau quantique** — état du matériel actuel, standards PQC du NIST, calendrier de dépréciation, liens externes
* **EN / FR** — bascule de langue avec détection automatique du navigateur
* **Sans dépendances** — Tailwind, Font Awesome et la police sont chargés via CDN ; rien à installer

### Lancer en local

* Ouvrez `index.html` directement dans votre navigateur
* Ou utilisez un serveur local — par ex. l'extension [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) sur VS Code
* Ou lancez `python3 -m http.server 8080` et ouvrez `http://localhost:8080`

### Note de sécurité

Tout s'exécute dans votre navigateur — aucun mot de passe ni donnée n'est jamais envoyé nulle part. L'outil mesure l'entropie du  *processus de génération* , pas des caractères produits. La vraie sécurité nécessite aussi la MFA, un hachage adapté côté serveur (Argon2id), et des mots de passe uniques partout.

### Auteur

Créé par [Guillaume YVES](https://github.com/GuillaumeYves)
