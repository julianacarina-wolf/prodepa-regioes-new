# Impressão da consulta em PDF — v1.3

## Funcionamento

O botão **PDF / Imprimir** abre uma visualização de relatório e chama a caixa de impressão do navegador. Para gerar o arquivo, selecione **Salvar como PDF**.

## Conteúdo do relatório

- todos os registros filtrados, independentemente da paginação da tela;
- filtros aplicados;
- data e hora de geração;
- total, atendidos e não atendidos;
- cabeçalho repetido em cada página;
- orientação A4 paisagem;
- preços somente em sessão administrativa autenticada;
- aviso de informação comercial restrita quando houver preços.

## Teste

1. Aplique um ou mais filtros.
2. Clique em **PDF / Imprimir**.
3. Confirme que todos os resultados filtrados aparecem.
4. Escolha **Salvar como PDF**.
5. Entre como administrador e repita para validar a coluna de preço.
6. Saia da administração e confirme que o preço não aparece no relatório público.

Caso a visualização não abra, permita pop-ups para o domínio do GitHub Pages.
