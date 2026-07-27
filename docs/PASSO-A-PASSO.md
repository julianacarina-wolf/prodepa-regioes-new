# Passo a passo de instalação

## 1. Salvar o projeto

Descompacte a pasta em `Documentos/PRODEPA-Regioes-v0.1`. Não abra o site diretamente de dentro do arquivo ZIP.

## 2. Atualizar a API

Na planilha oficial, abra `Extensões > Apps Script`. Substitua o conteúdo de `Código.gs` pelo conteúdo de `api/Code.gs` deste projeto e salve.

## 3. Implantar

Abra `Implantar > Gerenciar implantações`, edite a implantação, selecione `Nova versão` e publique. Use a URL do aplicativo da Web terminada em `/exec`.

## 4. Configurar o site

Abra `index.html`, clique em `Configurar API`, cole a URL, clique em `Testar conexão` e depois em `Salvar e carregar`.

## 5. Diagnóstico

- `API Google Sheets`: conexão funcionando.
- `Base local`: nenhuma API cadastrada.
- `Base local • API indisponível`: existe uma URL cadastrada, mas ela falhou. Abra a configuração e teste novamente.

## 6. Trocar ou remover a API

Clique em `Configurar API`. Para trocar, cole outra URL e salve. Para remover, clique em `Usar base local`.
