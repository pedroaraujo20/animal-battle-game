# 🎮 Animal Quest GBA - Jogo Estilo Game Boy Advance

Um RPG de aventura estilo Pokémon com visual pixel art retrô inspirado no Game Boy Advance! Explore um mundo aberto, capture animais selvagens e batalhe em um jogo completamente jogável no navegador.

## 🕹️ Como Jogar

1. Abra o arquivo `index.html` em seu navegador
2. Clique em "NOVO JOGO" para começar
3. Escolha seu animal inicial: Leão, Lobo ou Tigre
4. Use **WASD** ou **Setas** para mover seu personagem pelo mundo
5. Encontros aleatórios acontecem ao andar na grama!
6. Pressione **ESC** para abrir o menu do jogo

## ✨ Funcionalidades

### 🚶 Movimento Livre no Mundo
- Ande livremente pelo mapa usando WASD ou setas do teclado
- Mapa com diferentes tipos de terreno: grama, água, árvores, caminhos
- Sistema de colisão - não pode atravessar árvores ou água
- Animação de caminhada do personagem em pixel art

### ⚡ Encontros Aleatórios
- Animais selvagens aparecem ao andar na grama (15% de chance)
- Nível dos animais selvagens varia baseado no seu time
- Quanto mais você anda, maior a chance de encontro

### 🎮 Visual Estilo GBA
- Interface pixel art retrô autêntica
- Tela com proporção do Game Boy Advance (16:9)
- HUD minimalista mostrando dinheiro e armadilhas
- Barras de HP com cores dinâmicas (verde/amarelo/vermelho)
- Barra de XP para acompanhar o progresso
- Animação de lançamento de armadilha

### ⚔️ Sistema de Batalha
- Batalhas por turnos estilo RPG clássico
- 4 opções: LUTAR, MOCHILA, ANIMAL, FUGIR
- Menu de ataques com múltiplas habilidades
- Animações deHP e mensagens dinâmicas
- Visuais de batalha com plataformas e sprites flutuantes

### 🎯 Captura de Animais
- Use Armadilhas durante a batalha
- Animação visual de lançamento da armadilha
- Taxa de captura baseada no HP restante do animal
- Construa seu time com até vários animais
- Cada captura é única e emocionante!

### 📈 Sistema de Progressão
- Ganhe XP em batalhas e suba de nível
- Stats aumentam automaticamente (HP, Ataque, Defesa, Velocidade)
- Sistema de evolução - animais evoluem em níveis específicos
- Desbloqueie novas habilidades ao evoluir

### 💰 Economia
- Ganhe dinheiro vencendo batalhas ($10 × Nível do oponente)
- Use Poções para curar seus animais (restaura 50 HP)
- Comida dá XP extra para treinar mais rápido
- Compre mais Armadilhas para capturar mais animais

### 💾 Sistema de Save
- Salve seu progresso a qualquer momento (pressione ESC → SALVAR)
- Continue de onde parou
- Save automático no navegador (localStorage)
- Cada navegador tem seu próprio save individual

## 🦊 Animais Disponíveis

### 🌟 Iniciais
- **🦁 LEAO** (Normal) → Evolui para LEAO ALPHA (Nv. 16)
  - Habilidades: RUGIDO, MORDIDA → GARRA FORTE
- **🐺 LOBO** (Normal) → Evolui para LOBO ALPHA (Nv. 16)
  - Habilidades: UIVO, INVESTIDA → CACADA
- **🐅 TIGRE** (Lutador) → Evolui para TIGRE BRANCO (Nv. 18)
  - Habilidades: ARRANHAR, GOLPE DUPLO → FURIA

### 🌍 Animais Selvagens
- **🦅 AGUIA** (Voador) → Evolui para AGUIA REAL (Nv. 18)
- **🐍 COBRA** (Venenoso)
- **🐻 URSO** (Normal)
- **🦍 GORILA** (Lutador)

## 🗺️ O Mundo

### Tipos de Terreno
- **🌿 Grama**: Encontros aleatórios com animais selvagens
- **🌸 Flores**: Também tem encontros, área decorativa
- **🛤️ Caminho**: Seguro, sem encontros aleatórios
- **🌊 Água**: Bloqueada, não pode atravessar
- **🌲 Árvores**: Bloqueadas, formam as bordas do mapa

## 🎮 Controles

### No Mundo
- **W / ↑**: Mover para cima
- **S / ↓**: Mover para baixo
- **A / ←**: Mover para esquerda
- **D / →**: Mover para direita
- **ESC**: Abrir/Fechar menu

### Menu do Jogo (ESC)
- **TIME**: Ver seus animais e curá-los
- **MOCHILA**: Ver itens e dinheiro
- **SALVAR**: Salvar o jogo
- **FECHAR**: Voltar ao jogo

### Na Batalha
- **Mouse/Click**: Selecionar ações e ataques
- Menu intuitivo com 4 opções principais
- Animação visual ao lançar armadilha

## 🎯 Mecânicas

### Sistema de Batalha
1. **LUTAR**: Escolha um ataque para usar
2. **MOCHILA**: Use Armadilha para capturar ou Poção para curar
3. **ANIMAL**: (Futuro) Trocar de animal
4. **FUGIR**: Tente escapar (70% de chance)

### Cálculo de Dano
```
Dano = ((Ataque × Poder da Habilidade) / Defesa) / 5
+ Fator Aleatório (85% - 100%)
```

### Taxa de Captura
```
Taxa = (1 - HP_Restante / HP_Máximo) × 0.7 + 0.2
Mínimo: 20% | Máximo: 90%
```

### Progressão
- **XP necessário para próximo nível**: Nível × 20
- **HP por nível**: HP_Base + (Nível × 2)
- **Stats por nível**: Stat_Base + (Nível × 1.5)

## 🛠️ Tecnologias

- **HTML5**: Estrutura e Canvas para renderização
- **CSS3**: Visual pixel art estilo GBA
- **JavaScript**: Lógica do jogo, movimento, batalhas
- **Canvas API**: Renderização do mapa e personagem
- **LocalStorage**: Sistema de save/load

## 🎨 Características Visuais

- ✅ Visual autêntico de Game Boy Advance
- ✅ Tela com borda estilo console retrô
- ✅ Pixel art para terreno e personagem
- ✅ Animações de caminhada suaves
- ✅ Sprites flutuantes nas batalhas
- ✅ Barras de HP/XP dinâmicas
- ✅ Transições de tela instantâneas
- ✅ Interface minimalista e funcional
- ✅ Cores retrô autênticas

## 🚀 Como Executar

1. Extraia os arquivos do jogo
2. Abra `index.html` em qualquer navegador moderno
3. **Não requer servidor** - jogue offline!
4. Recomendado: Chrome, Firefox, Edge ou Safari

## 📝 Dicas de Jogo

- 🌿 Ande na grama para encontrar animais selvagens
- 💰 Deixe o animal com HP baixo antes de capturar
- 💊 Cure seus animais antes de explorar novamente
- 🎯 Animais evoluem automaticamente no nível certo
- 💾 Salve frequentemente para não perder progresso
- 🏃 Se estiver com HP baixo, fuja da batalha
- 🪤 Gerencie bem suas Armadilhas - custam $50 cada

## 🎯 Objetivos

- Capture todos os animais disponíveis
- Evolua seu time completo
- Alcance níveis altos
- Acumule dinheiro e itens
- Vença o máximo de batalhas possível

---

**Retorne à era de ouro dos RPGs portáteis! 🎮✨**

Desenvolvido com ❤️ para fãs de jogos retrô e RPGs clássicos!
