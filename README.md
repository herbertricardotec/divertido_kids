# 🎈 Divertido Kids

**Divertido Kids** é um jogo educativo interativo desenvolvido para crianças de **3 a 5 anos**, criado para estimular o reconhecimento de **cores, animais e números** com interface 3D tátil, animações suaves, efeitos sonoros lúdicos e narração com voz feminina em português do Brasil.

---

## 🎮 Modos de Jogo

1. **🎨 Cores**: Vermelho, Azul, Verde, Amarelo, Roxo e Laranja — com personagens 3D animados e formas auxiliares para acessibilidade.
2. **🐶 Animais**: Cachorro, Gato, Rato, Vaca, Porco, Sapo, Galinha e Peixe — ilustrados em estilo 3D animado.
3. **🔢 Números**: Números de **0 a 9** sorteados aleatoriamente (até 4 opções por tela) em blocos 3D acompanhados de estrelas douradas para incentivar a contagem visual.

---

## ✨ Recursos Principais

- **Visual 3D Claymorphism**: Botões táteis com relevo e resposta ao toque, cartões em estilo argila creme, placa de 5 estrelas douradas e confetes 3D.
- **Troféu 3D Interativo (Three.js)**: Na tela final, um troféu dourado 3D real com fundo transparente, estrelas orbitando e coração flutuante — a criança pode tocar para fazê-lo pular ou arrastar para girar em 360°.
- **Otimizado para Celular**: Layout responsivo adaptado a telas de smartphone (`100dvh`), suporte a *safe areas* e botões com áreas de toque confortáveis para dedos pequenos, sem rolagem durante as partidas.
- **Narração com Voz Feminina**: Síntese de voz em português do Brasil (`pt-BR`) via servidor (`/api/tts`) utilizando Gemini Text-to-Speech (`gemini-3.8-flash-lite-tts`, voz feminina `Kore`) com cache de frases, além de fallback automático para voz feminina nativa do navegador e botão de silenciar.
- **Efeitos Sonoros Integrados**: Sons leves de clique, acerto, incentivo e fanfarra de vitória sintetizados via Web Audio API.

---

## 📜 Como Jogar

1. **Escolha uma brincadeira**: Selecione **Cores**, **Animais** ou **Números** na tela inicial.
2. **Ouça a instrução**: A narradora fala qual item procurar (ex.: *"Clique na cor Azul"* ou *"Clique no Cachorro"*). Toque no balão de fala superior para ouvir novamente.
3. **Toque na resposta certa**:
   - **Acerto**: Confetes 3D, aplausos, estrela dourada no placar e mensagem de incentivo.
   - **Erro**: O cartão balança suavemente e a narradora ensina o nome do item tocado para ajudar no aprendizado.
4. **Vitória**: Cada partida tem **5 rodadas**. Ao concluir, o troféu 3D interativo e as estrelas conquistadas celebram o resultado.

---

## 🛠️ Stack e Arquitetura

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide React
- **3D em Tempo Real**: Three.js (`components/Trophy3D.tsx`)
- **Backend / API**: Node.js + Express 5 (`server.ts`) com middleware Vite em desenvolvimento e rota `POST /api/tts`
- **Síntese de Voz (Server-Side)**: `@google/genai` (`gemini-3.8-flash-lite-tts` via `v1beta`)

---

## ⚙️ Configuração e Execução Local

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure a variável de ambiente

Copie o arquivo de exemplo e informe sua chave no servidor:

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY=sua_chave_aqui
```

> A chave `GEMINI_API_KEY` é usada exclusivamente no servidor (`server.ts`). Caso não esteja configurada, o jogo continua funcionando com a voz feminina nativa do navegador (`SpeechSynthesis`) e os efeitos sonoros via Web Audio API.

### 3. Execute o projeto

```bash
# Desenvolvimento (Express + Vite na porta 3000)
npm run dev

# Build de produção
npm run build

# Execução em produção
NODE_ENV=production npm start
```

---

## 📁 Estrutura Principal

```text
├── server.ts                  # Servidor Express + rota server-side POST /api/tts
├── App.tsx                    # Fluxo de telas (Menu, Jogo e Resultado) e controle de som
├── constants.ts               # Itens de Cores, Animais, Números e mensagens positivas
├── types.ts                   # Tipagens TypeScript do jogo
├── components/
│   ├── Menu.tsx               # Tela inicial com seleção de modos 3D
│   ├── Game.tsx               # Tabuleiro interativo, placar de 5 estrelas e feedback
│   ├── Result.tsx             # Tela final de celebração
│   ├── Trophy3D.tsx           # Troféu dourado 3D interativo (Three.js, fundo transparente)
│   ├── Visual3D.tsx           # Ilustrações e personagens 3D animados
│   └── Confetti.tsx           # Animação de confetes 3D em canvas
└── services/
    ├── geminiService.ts       # Cliente da rota /api/tts, reprodução de áudio e fallback pt-BR
    └── soundEffects.ts        # Efeitos sonoros sintetizados via Web Audio API
```