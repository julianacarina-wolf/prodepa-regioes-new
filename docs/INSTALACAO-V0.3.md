# Instalação da versão 0.3

A imagem da API mostrou que a URL usada ainda apontava para uma implantação antiga. Esta versão rejeita automaticamente APIs antigas.

## 1. Atualizar o Apps Script
1. Abra a planilha e acesse **Extensões > Apps Script**.
2. Apague todo o conteúdo de `Código.gs`.
3. Cole todo o conteúdo de `api/Code.gs` desta pasta.
4. Salve.

## 2. Criar uma NOVA implantação
Não edite a implantação antiga.
1. Clique em **Implantar > Nova implantação**.
2. Tipo: **Aplicativo da Web**.
3. Executar como: **Eu**.
4. Quem pode acessar: **Qualquer pessoa** (ou a opção permitida pela organização).
5. Clique em **Implantar** e copie a NOVA URL terminada em `/exec`.

## 3. Verificar a nova API
Abra a nova URL no navegador. O início da resposta deve conter:

`"api":"PRODEPA_REGIOES","version":"0.3.0","schemaVersion":1`

Ela também deve informar `"headerRow":5` e retornar aproximadamente 144 municípios.

## 4. Configurar o site
1. Abra o novo `index.html`.
2. Clique em **Configurar API**.
3. Apague a URL antiga e cole a nova URL `/exec`.
4. Clique em **Testar conexão** e depois em **Salvar e carregar**.
5. Pressione `Ctrl + F5`.
