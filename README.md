<h1 align="center">I don't have GOTY and i must HYAA!</h1>

<p align="center">Um minigame de estilingue no navegador. Link tem 60 segundos para acertar os alvos de Lucia e Jason no palco do Peacock Theater.</p>

<p align="center">
  <a href="#como-jogar">Como jogar</a> ·
  <a href="#como-funciona">Como funciona</a> ·
  <a href="#desenvolvimento">Desenvolvimento</a> ·
  <a href="#créditos">Créditos</a>
</p>

<p align="center">
  <img src="docs/menu.png" width="800" alt="Título do jogo à esquerda e Link apontando o estilingue à direita, com o palco desfocado ao fundo">
</p>

## Como jogar

O jogo funciona offline em navegadores com WebGL 2, no computador ou no celular.

1. Baixe [hyaa.zip](https://github.com/SamirFerreira22/I-dont-have-GOTY-and-i-must-HYAA/releases/latest/download/hyaa.zip), extraia o arquivo e abra `index.html`.
2. Selecione **Jogar**. O cronômetro começa quando Link chega ao canto inferior esquerdo. Clique ou toque no alvo para disparar. No teclado, mire com as setas e dispare com a barra de espaço.
3. Use **Esc** ou o botão de pausa para interromper a partida. Ao terminar, confira a pontuação e tente superar seu recorde.

> **Dica**
>
> Quando Navi ficar vermelha, acerte o alvo abaixo dela. Ele vale o triplo, incluindo o combo. Com um combo de 2×, um acerto no centro rende 1.200 pontos.

## Como funciona

No menu, a câmera percorre o palco do Peacock Theater enquanto Link respira sem perder a mira e as letras do título flutuam. Use o botão **Animações do menu** para pausar esses movimentos e começar a partida sem a transição. O navegador guarda a escolha quando o armazenamento local está disponível.

Cada acerto vale 100 pontos. No centro dourado, o **HYAA!** vale 200. A cada três acertos seguidos, o multiplicador sobe um nível, até 5×. Um erro encerra o combo. O recorde fica salvo no navegador quando o armazenamento local está disponível.

Os alvos aparecem em fileiras ou combinam movimentos diferentes. Cada acerto comum acrescenta 1% da velocidade inicial e cada HYAA acrescenta 2%. A velocidade chega a 1,4×, permanece a mesma ao errar e volta ao normal no início da próxima partida.

Cada aparição elegível tem 25% de chance de receber o bônus. Navi acompanha um alvo por vez e Link sorri quando você o acerta.

<p align="center">
  <img src="docs/bonus.png" width="800" alt="Navi vermelha com a marca de 3× sobre o alvo de Jason durante uma partida">
</p>

## Desenvolvimento

O projeto usa JavaScript, Three.js e Vite. Para desenvolver, instale o Node.js 24 com npm.

### Código-fonte

- Interface, controles e cronômetro. [index.html](index.html) · [main.js](src/main.js) · [style.css](src/ui/style.css)
- Pontuação, velocidade, movimentos e detecção de acertos. [round.js](src/game/round.js) · [waves.js](src/game/waves.js) · [scene.js](src/game/scene.js)
- Cenário, personagens e animações. [theater.js](src/art/theater.js) · [link.js](src/art/link.js) · [Ilustrações](src/art/)
- Efeitos visuais e sons. [feedback.js](src/ui/feedback.js)

### Compilar o jogo

Na raiz do projeto, instale as dependências e gere a versão offline.

```sh
npm ci
npm run build
```

A compilação gera `dist/index.html` com as ilustrações, os sons, as fontes e as licenças incorporados.

### Prévia e testes

Com as dependências instaladas, execute os testes e inicie o servidor de desenvolvimento.

```sh
npm test
npm run dev
```

Abra o endereço exibido no terminal. Para conferir a versão compilada, use `npm run preview` ou abra `dist/index.html` sem conexão com a internet.

## Créditos

Projeto de portfólio gratuito, educacional e sem fins lucrativos. O resultado da premiação faz parte da piada. A inspiração vem do minigame de tiro ao alvo de *The Legend of Zelda: Ocarina of Time* e da rivalidade imaginária com *Grand Theft Auto VI*. As franquias pertencem aos respectivos titulares. Este projeto é independente.

Link, Navi e o escudo Deku pertencem à Nintendo. Lucia e Jason pertencem à Rockstar Games. As ilustrações dos personagens e do troféu do The Game Awards foram reinterpretadas a partir das referências fornecidas para o projeto. A [pose de Link no menu](src/art/link-menu.svg) é uma ilustração original para o projeto, baseada no esboço e na referência visual fornecidos pelo responsável. O cenário é uma versão estilizada do [Peacock Theater](https://www.peacocktheater.com/), em Los Angeles.
