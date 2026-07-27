# PRODEPA Regiões v1.3

Consulta pública integrada ao Google Sheets com dashboard, detalhes por município, mapa gerencial por regiões, exportações, PWA e painel administrativo com login Google.

Administrador inicial: `juliana.carina@gmail.com`.

## Configuração obrigatória do login
1. Crie um OAuth Client ID do tipo Web no Google Cloud Console.
2. Origem JavaScript autorizada: `https://julianacarina-wolf.github.io`.
3. Cole o Client ID em `js/config.js` e em `api/Code.gs`.
4. Substitua o código do Apps Script e crie uma nova versão da implantação.
5. Envie os arquivos do site ao GitHub e aguarde o Pages atualizar.

Consulte `docs/MANUAL-INSTALACAO-V1.0.pdf`.


## Controle administrativo da configuração da API
- O botão **Configurar API** inicia oculto para usuários públicos.
- Ele aparece somente depois que o login Google é validado pela API e o e-mail consta em `AUTHORIZED_EMAILS`.
- No logout, falha de autenticação ou recarregamento da página, o botão volta a ficar oculto.
- A função de abertura e a gravação da URL também verificam a existência de uma sessão administrativa válida.
- A URL padrão para todos os usuários continua sendo definida em `js/config.js`.

Consulte `docs/IMPLEMENTACAO-ACESSO-ADMIN-V1.2.md`.


## Preços restritos na versão 1.2

A API pública não retorna preços. Os valores são carregados somente após autenticação Google autorizada, por meio de `action=adminData`. Consulte `docs/IMPLEMENTACAO-PRECO-RESTRITO-V1.2.md`.

## Impressão da consulta em PDF — versão 1.3

O botão **PDF / Imprimir** gera um relatório independente com todos os registros resultantes dos filtros, e não apenas a página atual da tabela. O relatório inclui filtros aplicados, data e hora, totais de atendimento e, quando a sessão administrativa estiver ativa, preço médio e coluna de preço. Na caixa de impressão do navegador, selecione **Salvar como PDF**.
