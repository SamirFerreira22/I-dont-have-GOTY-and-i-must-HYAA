# I don't have GOTY and i must HYAA!

[![CI](https://github.com/SamirFerreira22/I-dont-have-GOTY-and-i-must-HYAA/actions/workflows/ci.yml/badge.svg)](https://github.com/SamirFerreira22/I-dont-have-GOTY-and-i-must-HYAA/actions/workflows/ci.yml)
[**Baixar a última versão**](https://github.com/SamirFerreira22/I-dont-have-GOTY-and-i-must-HYAA/releases/latest/download/hyaa.zip)

Nesta paródia, *GTA VI* leva o GOTY de 2026 e Link criança pede revanche no palco do Peacock Theater, em Los Angeles. Com o estilingue e a companhia de Navi, ele tem 60 segundos para acertar os alvos de papelão de Lucia e Jason.

![Link criança com o escudo Deku e Navi diante dos alvos de Lucia e Jason no Peacock Theater](docs/menu.png)

## Como jogar

Para jogar a versão publicada, extraia `hyaa.zip` e abra `index.html` em um navegador com WebGL 2. Para experimentar as mudanças da `develop`, use o servidor de desenvolvimento ou abra `dist/index.html` após o build. O jogo funciona offline e guarda seu recorde no navegador quando o armazenamento local está disponível.

| Ação | Controle |
| --- | --- |
| Mirar e disparar | Clique ou toque no alvo |
| Jogar pelo teclado | Setas para mirar e espaço para disparar |
| Pausar e continuar | Esc ou botão de pausa |

Na `develop`, cada alvo segue seu próprio movimento. Enquanto um oscila, outro pode surgir em um canto ou avançar e mudar de direção no meio do caminho. Entre essas combinações, fileiras de três a cinco alvos atravessam o palco.

O ritmo acompanha os acertos. Cada acerto comum acrescenta 1% da velocidade inicial, e um acerto no centro (**HYAA!**) acrescenta 2%. O limite é 1,4× a velocidade inicial. Errar quebra o combo e mantém a velocidade. A partida dura 60 segundos e começa sempre na velocidade normal.

Acerte a figura para ganhar 100 pontos ou o centro dourado para ganhar 200. A cada três acertos seguidos, o multiplicador sobe um nível, até 5×. Um erro interrompe a sequência.

**Siga a Navi vermelha.** Quando ela paira sobre um alvo com a marca de 3×, o acerto vale o triplo, incluindo o combo. Com um combo de 2×, o centro desse alvo rende 1.200 pontos. A chance é de 25% a cada aparição elegível. Só um alvo recebe o bônus por vez. Link abre um leve sorriso quando você acerta esse alvo.

![Navi vermelha indica o alvo que vale o triplo no palco do Peacock Theater](docs/bonus.png)

## Desenvolvimento

Use Node.js 24 e npm. Para iniciar o servidor de desenvolvimento, execute na raiz do projeto

```sh
npm ci
npm run dev
```

- `npm test` verifica a pontuação, os bônus, a mira e as sequências de alvos.
- `npm run build` gera `dist/index.html` com modelos, ilustrações, fontes, sons e licenças incorporados.
- `npm run preview` serve a versão compilada via HTTP.

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Interface, logotipo e ícones |
| `src/main.js` | Telas, controles e cronômetro |
| `src/game/` | Regras da partida, câmera, movimento e detecção dos acertos |
| `src/art/` | Palco 3D em Three.js, personagens em SVG e animações de Link e Navi |
| `src/ui/` | Estilos, animações de acerto e sons sintetizados com Web Audio |
| `test/` | Testes com o executor nativo do Node.js |
| `.github/workflows/ci.yml` | Validação e publicação das releases |

## Versões e releases

As mudanças são desenvolvidas e testadas na `develop` local. O envio ao GitHub, a integração na `main` e a criação da tag dependem de revisão e aprovação do responsável pelo projeto.

Cada pull request e push em `main` passa pelos testes e pelo build no [GitHub Actions](https://github.com/SamirFerreira22/I-dont-have-GOTY-and-i-must-HYAA/actions). Tags no formato `vMAJOR.MINOR.PATCH` também publicam uma release com `hyaa.zip` após as verificações.

Depois da aprovação e do merge, para lançar uma correção a partir da `main` atualizada e sem alterações pendentes, execute

```sh
npm version patch
git push origin main --follow-tags
```

## Créditos

Projeto de portfólio gratuito, educacional e sem fins lucrativos. O resultado da premiação faz parte da piada. A inspiração vem do minigame de tiro ao alvo de *The Legend of Zelda: Ocarina of Time* e da rivalidade imaginária com *Grand Theft Auto VI*. As franquias pertencem aos respectivos titulares. Este projeto é independente.

Os personagens, o escudo Deku e o troféu do The Game Awards foram reinterpretados a partir de referências fornecidas para o projeto. Link e Navi pertencem à Nintendo. Lucia e Jason pertencem à Rockstar Games. O cenário é uma interpretação estilizada do [Peacock Theater](https://www.peacocktheater.com/), inspirada também em [imagens do palco da premiação](https://www.videogameschronicle.com/features/opinion/the-game-awards-was-one-of-the-best-but-it-should-do-more/).

A renderização usa [Three.js](https://threejs.org/) (MIT). [Lilita One](https://fontsource.org/fonts/lilita-one) e [Nunito Sans](https://fontsource.org/fonts/nunito-sans) são distribuídas pelo Fontsource sob a SIL Open Font License 1.1.
