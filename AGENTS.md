# Orientações do projeto

## Jogo

- Mantenha a proposta de um minigame web simples, divertido, gratuito, educacional e sem fins lucrativos. A premiação faz parte da paródia.
- Preserve a direção de arte com personagens em 2D e cenário em Three.js. Mantenha os controles por mouse, toque e teclado e a versão offline em um único HTML.
- Use recursos próprios, gratuitos com licença compatível ou referências fornecidas pelo responsável. Registre a autoria e preserve os créditos e as licenças dos recursos utilizados.

## Código e documentação

- Escreva em português do Brasil nas mensagens, na interface e na documentação. Siga os nomes e o estilo do código existente.
- Use a skill Ponytail ao programar. Prefira mudanças pequenas, legíveis e sem dependências desnecessárias. Comente brevemente apenas decisões que precisem de explicação.
- Use as skills disponíveis quando forem úteis. Antes de adicionar uma nova, explique a finalidade e aguarde a aprovação do responsável.
- Organize os arquivos por responsabilidade. As regras e a cena ficam em `src/game/`, a arte em `src/art/`, a interface e os efeitos em `src/ui/` e os testes em `test/`. A entrada da aplicação é `src/main.js`.
- Mantenha o README no padrão do [reset-anydesk](https://github.com/SamirFerreira22/reset-anydesk), com apresentação centralizada, atalhos, captura de tela, instruções de uso, funcionamento e desenvolvimento com links para o código. Atualize a documentação e as capturas de `docs/` quando as mudanças as tornarem desatualizadas.

## Desenvolvimento e revisão

1. Trabalhe na `develop` local. Confira o estado do Git e preserve as mudanças do responsável. Faça commits pequenos e descritivos.
2. Use Node.js 24 e npm. Instale as dependências com `npm ci` em uma cópia limpa. Cubra mudanças de lógica com testes e execute `npm test` e `npm run build`.
3. Para mudanças de interação ou aparência, confira os fluxos afetados no navegador, em tela larga e estreita. Verifique também `dist/index.html` offline. Informe o que foi testado e eventuais limitações.
4. Apresente as mudanças para análise funcional. Não envie alterações ao remoto, abra PRs, faça merge ou publique uma versão sem autorização explícita para a etapa correspondente. Uma autorização pode abranger várias etapas da mesma entrega.
5. Integre a `develop` à `main` por pull request. Descreva o escopo, os testes e como reproduzir o comportamento. Antes do merge, exija CI verde no último commit e aprovação funcional do responsável para a versão em análise. Se o conteúdo mudar, repita as verificações pertinentes.
6. O responsável acumula as funções de desenvolvimento, teste e aprovação. Registre a decisão real na PR, inclusive quando comunicada na conversa. O agente pode executar os testes e preparar a revisão, mas não aprova em nome do responsável.

## Publicação

- Mantenha o repositório privado até autorização para mudar a visibilidade.
- Publique apenas a partir da `main` aprovada e com CI verde. Mantenha a versão do pacote e do lockfile alinhada à tag anotada `vMAJOR.MINOR.PATCH`.
- Use o [workflow de CI](.github/workflows/ci.yml) para gerar a release. Confira a tag, o commit e o conteúdo de `hyaa.zip` no GitHub. Não substitua uma versão publicada sem autorização específica.
- Não versione `dist/`, `node_modules/`, arquivos temporários ou credenciais.
