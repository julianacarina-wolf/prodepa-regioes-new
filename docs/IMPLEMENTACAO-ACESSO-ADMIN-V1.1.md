# Implementação do acesso administrativo à configuração da API — v1.1

## Comportamento implementado

1. O botão `Configurar API` possui os atributos `hidden` e `aria-hidden="true"` no carregamento inicial.
2. A função `atualizarInterfaceAdministrativa(false)` mantém os controles administrativos ocultos.
3. Depois da autenticação, o frontend envia o ID Token para `?action=auth`.
4. Somente quando o Apps Script retorna `success: true`, o botão é exibido.
5. No logout ou em falha de autenticação, o botão é ocultado novamente.
6. As funções de abrir, salvar e remover a configuração verificam a sessão administrativa.

## API padrão

Edite `js/config.js` e informe a implantação oficial:

```javascript
window.PRODEPA_API_URL = 'https://script.google.com/macros/s/SEU_ID/exec';
```

A URL salva por um administrador na tela de configuração continua tendo prioridade apenas no navegador em que foi gravada, por meio de `localStorage`.

## Publicação

1. Configure `window.PRODEPA_API_URL` e `window.PRODEPA_GOOGLE_CLIENT_ID` em `js/config.js`.
2. Confirme o mesmo Client ID em `api/Code.gs`.
3. Publique uma nova versão do Apps Script.
4. Substitua os arquivos no repositório do GitHub Pages.
5. Aguarde a publicação e atualize a página com `Ctrl+F5`.
6. Caso o PWA mantenha conteúdo antigo, remova os dados do site ou desinstale e reinstale o aplicativo.

## Observação de segurança

Ocultar elementos no navegador melhora a interface, mas não substitui autorização no servidor. O `Code.gs` continua responsável por validar o ID Token, o OAuth Client ID, o e-mail verificado e a lista `AUTHORIZED_EMAILS` antes de permitir atualização ou consulta da auditoria.
