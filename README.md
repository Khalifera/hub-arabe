# Hub de Árabe — v1.0 (MSA + Notas de Conversação)

Aplicação web estática e modular para aprender árabe do zero absoluto, seguindo o mesmo design system **Linear Precision** do Hub de Estruturas (dark/light, enquadramento unificado, mobile e impressão).

## Como abrir
Basta abrir [index.html](index.html) em qualquer navegador moderno (ou rodar `npx http-server .` na pasta para servir localmente).

## Estrutura
- `index.html` / `styles.css` — shell principal, tipografia árabe (`Noto Naskh Arabic`), tema claro/escuro e layout RTL.
- `js/data-alphabet.js` — 28 letras completas (4 formas com ZWJ), harakat, 54 palavras/expressões (MSA + fala) e 6 raízes triconsonantais.
- `js/core.js` — áudio via Web Speech (`ar-SA`), remoção de harakat, analisador contextual RTL e cartões visuais.
- `js/lessons-mod1.js` .. `js/lessons-mod4.js` — 4 módulos, 21 lições guiadas (do alfabeto às raízes e verbos).
- `js/practice.js` — 21 exercícios interativos (múltipla escolha e digitação) com dicas, solução e ponte para o Laboratório.
- `js/lab.js` — 5 modos: **Construtor de Palavras**, **Quiz de Alfabeto & Formas**, **Leitura com/sem Harakat**, **Caderno de Caligrafia RTL** e **Explorador de Raízes**.
- `js/tools.js` — Alfabeto 28, Vocabulário, Harakat & Sinais, Analisador de Palavras e Checklist salvo em `localStorage`.
- `js/app.js` — navegação, atalhos, tema e inicialização.
