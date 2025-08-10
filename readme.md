# Yu-Gi-Oh | Jo-ken-po Edition

![status](https://img.shields.io/badge/status-ativo-brightgreen) ![stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JavaScript-blue) ![challenge](https://img.shields.io/badge/DIO-desafio-purple)

Um mini–jogo de duelo estilo Pedra–Papel–Tesoura com cartas, sons, placar e responsividade mobile, feito para o desafio da DIO. O foco é uma experiência direta, fluida e com “a sua cara”, mantendo código simples e organizado.

---

## Prévia

- Battle 1v1 com cartas visuais
- Placar de vitórias/derrotas
- Sons de vitória/derrota + BGM
- Layout que se adapta ao mobile

---

## Features

- Cartas dinâmicas a partir de um JSON (preload de imagens para UX suave)
- Duelo com regras clássicas (Rock > Scissors > Paper > Rock)
- Placar persistente na sessão
- Sons do duelo e música de fundo (com fallback para autoplay bloqueado)
- Responsivo via media query configurável

---

## Tecnologias

- HTML, CSS, JavaScript puro
- Assets estáticos (imagens, áudios, JSON)
- Sem dependências externas obrigatórias

---

## Como funciona (resumo técnico)

- Carregamento: `loadCardsData()` busca `./src/assets/data/characters.json`, guarda em cache (`cards`) e faz preload de imagens.
- Mão de cartas: `dealCardsToZone()` cria `<img>` com verso e eventos (click para duelar, hover para pré-visualizar).
- Duelo: `startBattle()` prepara o campo, sorteia carta do computador e avalia o resultado em `evaluateDuel()`.
- UI: atualiza campo, detalhes da carta, placar e botão de “próxima rodada”.
- Responsividade: `isMobile()` usa `MOBILE_QUERY` para definir o tamanho da mão em `getHandSize()`.

---

## Estrutura de pastas (sugerida)

```
.
├─ index.html
├─ src/
│  ├─ styles/
│  │  └─ styles.css
│  ├─ scripts/
│  │  └─ app.js
│  └─ assets/
│     ├─ icons/
│     │  ├─ card-back.png
│     │  └─ ...imagens de cartas...
│     ├─ audios/
│     │  ├─ win.wav
│     │  ├─ lose.wav
│     │  └─ bgm.(mp3|wav)
│     └─ data/
│        └─ characters.json
└─ preview/ (opcional para README)
```

---

## Characters.json (formato)

Cada carta no JSON deve conter pelo menos:

```json
[
  {
    "id": 0,
    "name": "Knight",
    "attribute": "Rock",
    "image": "./src/assets/icons/knight.png"
  },
  {
    "id": 1,
    "name": "Mage",
    "attribute": "Paper",
    "image": "./src/assets/icons/mage.png"
  }
]
```

- id: número único da carta
- attribute: “Rock”, “Paper” ou “Scissors”
- image: caminho relativo válido para a imagem

Dica: mantenha os IDs coerentes com a forma como você acessa as cartas no código (por índice ou por id).

---

## Rodando localmente

Importante: como existe `fetch` para JSON local, você precisa servir via HTTP (abrir o HTML direto no file:// costuma bloquear).

Opções simples (escolha uma):

- VS Code Live Server
  - Clique com direito no `index.html` > “Open with Live Server”
- Python (já vem no macOS/Linux; no Windows, instale Python):
  - Python 3: `python -m http.server 8080`
  - Acesse: http://localhost:8080
- Node (http-server):
  - `npx http-server -p 8080`
  - Acesse: http://localhost:8080

---

## Como jogar

1. Abra o jogo em um servidor local.
2. Clique em uma das cartas da sua mão para iniciar o duelo.
3. Veja o resultado, o placar e use o botão para ir à próxima rodada.
4. No mobile, a mão é menor por padrão para caber na tela.

---

## Configurações úteis

- MOBILE_QUERY: `(max-width: 768px)` — altera o comportamento de `getHandSize()` para 3 (mobile) ou 5 (desktop).
- Áudio:
  - Alguns navegadores bloqueiam autoplay. O código já usa `play().catch(...)` para evitar erro e você pode exibir um botão “Ativar som” caso necessário.

---

## Boas práticas aplicadas

- Pré-carregamento de imagens para reduzir “flash” no duelo
- Cache do JSON para evitar recarregar cartas a cada rodada
- Separação de responsabilidades (carregar, renderizar, lógica de jogo, áudio)
- Funções pequenas e focadas para leitura rápida

---

## Possíveis melhorias (roadmap)

- Modo “melhor de 3”
- Animações de entrada/saída das cartas
- Estados de loading nos botões
- Persistir placar em `localStorage`
- Tela de resultados finais com share
- Recursividade ainda quebra, sujeita a melhorias

---

## Problemas conhecidos

- Se abrir o `index.html` direto (file://), o `fetch` do JSON pode falhar — use um servidor local.
- Autoplay pode ser bloqueado; o usuário talvez precise clicar em algo para liberar o som.

---

## Agradecimentos

- Desafio DIO por inspirar o projeto.
- E a min, pelo meu esforço e entusiamo.

---
