# Instalação da API v0.5

## 1. Cole o código

1. Abra a planilha oficial.
2. Acesse **Extensões > Apps Script**.
3. Abra `Código.gs`.
4. Apague todo o conteúdo.
5. Cole o conteúdo de `api/Code.gs`.
6. Clique em **Salvar**.

## 2. Teste no editor

1. Na barra superior, abra o seletor de funções.
2. Escolha **testarAPI**.
3. Clique em **Executar**.
4. Autorize o acesso, se solicitado.
5. Abra **Registro de execução**. O resultado deve informar aproximadamente 145 municípios, começando por ABAETETUBA e terminando por XINGUARA.

## 3. Publique uma nova implantação

1. Clique em **Implantar > Nova implantação**.
2. Selecione **Aplicativo da Web**.
3. Executar como: **Eu**.
4. Quem pode acessar: **Qualquer pessoa** ou a opção permitida pela organização.
5. Clique em **Implantar**.
6. Copie a URL terminada em `/exec`.

## 4. Valide a URL

Abra `SUA_URL/exec?action=health`. A resposta deve mostrar `version: 0.5.0`.
Depois abra somente `SUA_URL/exec`; o JSON deve mostrar `total: 145` ou a quantidade atual da planilha.

## 5. Conecte o site

Abra `index.html`, clique em **Configurar API**, cole a nova URL, teste e salve.
