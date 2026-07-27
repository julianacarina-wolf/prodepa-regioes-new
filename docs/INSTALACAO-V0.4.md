# Instalação da API v0.4

## 1. Substitua o código

1. Abra a planilha oficial.
2. Acesse **Extensões > Apps Script**.
3. Abra o arquivo `Código.gs`.
4. Apague todo o conteúdo.
5. Copie e cole o conteúdo de `api/Code.gs` deste pacote.
6. Clique em **Salvar**.

## 2. Teste dentro do editor

1. No seletor de funções, escolha `readData_`.
2. Clique em **Executar**.
3. Autorize o acesso quando solicitado.
4. A execução deve terminar sem erro.

## 3. Crie uma NOVA implantação

1. Clique em **Implantar > Nova implantação**.
2. Tipo: **Aplicativo da Web**.
3. Executar como: **Eu**.
4. Quem pode acessar: **Qualquer pessoa** (ou a opção permitida pela sua organização).
5. Clique em **Implantar**.
6. Copie a URL completa terminada em `/exec`.

## 4. Valide antes de usar no site

Abra no navegador:

`SUA_URL_EXEC?action=health`

A resposta deve conter:

- `"api":"PRODEPA_REGIOES"`
- `"version":"0.4.0"`
- `"schemaVersion":2`
- `"success":true`

Depois abra somente `SUA_URL_EXEC`. A resposta deve indicar `total: 145` (ou a quantidade atual da planilha) e começar por municípios reais.

## 5. Conecte o site

1. Abra `index.html`.
2. Clique em **Configurar API**.
3. Cole a URL terminada em `/exec`.
4. Clique em **Testar conexão**.
5. Clique em **Salvar e carregar**.
