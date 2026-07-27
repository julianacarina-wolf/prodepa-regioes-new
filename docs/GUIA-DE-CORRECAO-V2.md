# Correção da exibição “undefined” – versão 2.0

## Motivo do problema

A API estava retornando registros, mas os nomes das propriedades não coincidiam exatamente com os nomes esperados pelo site. A versão 2 normaliza acentos, espaços, letras maiúsculas e variações comuns dos cabeçalhos.

## Instalação

### 1. Fazer uma cópia de segurança

Copie a pasta atual `PRODEPA-Regioes` e renomeie a cópia para `PRODEPA-Regioes-backup`.

### 2. Preservar a URL da API

Abra o arquivo atual `js/config.js` e copie a URL terminada em `/exec`. No pacote novo, cole essa mesma URL em `js/config.js`.

### 3. Atualizar o site

Substitua a pasta atual pelos arquivos desta versão ou copie somente `js/app.js` para a pasta `js`.

### 4. Atualizar o Apps Script

Abra a planilha, acesse `Extensões > Apps Script`, substitua o conteúdo de `Código.gs` pelo arquivo `api/Code.gs` e salve.

### 5. Criar nova versão da implantação

Acesse `Implantar > Gerenciar implantações`, edite a implantação, escolha `Nova versão` e clique em `Implantar`. A URL `/exec` normalmente permanece a mesma.

### 6. Limpar o cache

Feche a página do site, abra novamente o `index.html` e pressione `Ctrl + F5`.

## Validação

No cabeçalho deve aparecer `API Google Sheets • ... municípios`. Na tabela não deve aparecer `undefined`. O total deve considerar apenas linhas que possuem município e eliminar nomes duplicados.
