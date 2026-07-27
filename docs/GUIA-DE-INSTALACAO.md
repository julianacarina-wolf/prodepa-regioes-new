# Guia de instalação

## Estrutura da base
A API lê as colunas A:H da aba `regiao`, usando a linha 5 como cabeçalho.

Campos: MUNICÍPIO, BACKBONE, ULTIMA MILHA, ATENDIDO, MESORREGIÃO, REGIAO_INTEGRACAO, Atualização e Preço.

## Publicação
Cole `api/Code.gs` em um projeto Apps Script vinculado à planilha, publique como Aplicativo da Web e informe a URL em `js/config.js`.

## Atualização
As alterações feitas na planilha serão lidas a cada consulta à API. A documentação técnica e o manual completos serão consolidados em PDF após a validação final do projeto.
