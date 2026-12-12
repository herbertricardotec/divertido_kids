# 🎈 Divertido Kids

**Divertido Kids** é um jogo educativo interativo desenvolvido para crianças de **3 a 5 anos**. O objetivo é auxiliar no aprendizado e identificação de cores, animais e números de forma lúdica, visual e sonora.

O jogo utiliza inteligência artificial (Google Gemini) para gerar narração de voz, tornando a experiência acessível e divertida, incentivando a criança a cada acerto.

## 🎮 Modos de Jogo

O jogo possui três modos principais, cada um focado em uma área de aprendizado:

1.  **🎨 Cores**: Vermelho, Azul, Verde, Amarelo, Roxo e Laranja.
2.  **🐶 Animais**: Cachorro, Gato, Rato, Vaca, Porco, Sapo, Galinha e Peixe.
3.  **🔢 Números**: Do número 1 ao 5.

## 📜 Regras e Como Jogar

O funcionamento é simples e intuitivo para crianças pequenas:

1.  **Escolha um Modo**: Na tela inicial, selecione entre Cores, Animais ou Números.
2.  **Ouça a Instrução**: O jogo falará em voz alta o que a criança deve procurar (ex: *"Clique no Gato"* ou *"Clique na cor Azul"*).
    *   *Dica*: Se precisar ouvir novamente, basta clicar no botão de som na parte superior.
3.  **Encontre a Opção Correta**: Várias opções aparecerão na tela. A criança deve clicar na figura correspondente à instrução.
    *   **✅ Acerto**: A criança ganha confetes, uma mensagem de parabéns e uma estrela no placar.
    *   **❌ Erro**: O item treme e o jogo ensina o nome do item clicado incorretamente (ex: *"Ops! Esse é o Cachorro"*), ajudando na correção e aprendizado.
    *   **⏳ Bloqueio de Som**: Após clicar, aguarde o som terminar para tentar novamente.
4.  **Complete as Rodadas**: Cada partida tem **5 rodadas**.
5.  **Tela Final**: Ao final, o jogo mostra quantas estrelas a criança conquistou, com muita festa!

## 🛠️ Tecnologias Utilizadas

*   **React & TypeScript**: Estrutura e lógica do jogo.
*   **Tailwind CSS**: Estilização, cores vibrantes e responsividade.
*   **Google Gemini API**: Geração de áudio (Text-to-Speech) em tempo real para as instruções e feedbacks.
*   **Lucide React**: Ícones visuais.

## ⚙️ Configuração Necessária

Para que a voz do jogo funcione corretamente, é necessário uma chave de API do Google (API Key).

1.  O projeto busca a chave na variável de ambiente: `process.env.API_KEY`.
2.  Sem a chave, o jogo funcionará visualmente, mas sem os recursos de áudio.

---

*Desenvolvido com carinho para o aprendizado infantil.* 🌟