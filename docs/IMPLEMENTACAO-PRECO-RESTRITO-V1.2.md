# PRODEPA Regiões v1.2 — preço restrito ao administrador

## Comportamento público

- A API `action=data` não envia o campo `preco`.
- A tabela, a ficha do município, os indicadores, o dashboard e as exportações não mostram preço.
- O preço não é apenas ocultado visualmente: ele é removido da resposta pública da API.

## Comportamento administrativo

Após o Google confirmar uma conta autorizada:

1. o frontend chama `action=adminData` com o ID Token;
2. o Apps Script valida o token, o OAuth Client ID, o e-mail verificado e a lista branca;
3. a API retorna a base completa, incluindo o preço;
4. a coluna, o indicador, o gráfico, a ficha e as exportações passam a exibir o preço.

Ao clicar em **Sair**, o token é descartado, os elementos de preço são ocultados e a base pública é recarregada.

## Publicação obrigatória

Esta versão altera o frontend e o Apps Script. Portanto:

1. substitua o conteúdo do Apps Script pelo novo `api/Code.gs`;
2. crie uma nova versão da implantação ou edite a implantação existente;
3. mantenha a URL `/exec` no `js/config.js`;
4. publique todos os arquivos do pacote no GitHub Pages;
5. force a atualização do site ou limpe o cache do navegador, pois o cache PWA passou para `prodepa-v1.2`.

## Observação sobre a base local

O arquivo `js/dados.js` pode conter preço para contingência, mas a interface pública nunca o apresenta. Para proteção máxima contra inspeção do código estático, recomenda-se gerar futuramente uma versão pública de `dados.js` sem preços ou remover a contingência local quando a API estiver estável.
