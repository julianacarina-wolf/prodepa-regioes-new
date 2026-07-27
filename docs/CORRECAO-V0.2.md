# Correção v0.2 — municípios exibidos como números

## Causa
A implantação ativa estava lendo uma faixa ou estrutura incorreta e devolvia números de linha como município.

## Correção
A API v0.2 lê exclusivamente:

- aba: `regiao`
- cabeçalho: `A5:H5`
- dados: `A6:H` até a última linha

O site também rejeita registros que tenham município apenas numérico ou que não possuam os demais campos.

## Instalação
1. Abra `Extensões > Apps Script` na planilha.
2. Substitua todo o conteúdo de `Código.gs` pelo arquivo `api/Code.gs` deste pacote.
3. Salve.
4. Abra `Implantar > Gerenciar implantações`.
5. Clique no lápis, escolha `Nova versão` e clique em `Implantar`.
6. Abra a URL `/exec` no navegador. O JSON deve mostrar `"version":"0.2.0"` e uma lista iniciando por `ABAETETUBA`.
7. No site, pressione `Ctrl + F5`. Se necessário, clique em `Configurar API`, cole novamente a URL e salve.

## Diagnóstico opcional
Acrescente `?diagnostico=1` ao final da URL `/exec`. A resposta mostrará os cabeçalhos, o total e três registros de exemplo.
