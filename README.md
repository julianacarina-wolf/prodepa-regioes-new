# PRODEPA Regiões v2.1

Versão modular com consulta, dashboard por cores, mapa gerencial, impressão em PDF e painel administrativo.

## Preço médio

O preço médio fica oculto por padrão. Após autenticação, o administrador pode habilitar temporariamente em **Painel administrativo > Configurações > Exibir preço médio no dashboard**. Ao sair, a opção é desativada automaticamente.

## Publicação

1. Configure `js/config.js`.
2. Atualize o `api/Code.gs` no Apps Script.
3. Envie o conteúdo desta pasta para a raiz do repositório `prodepa-regioes-new`.
4. Publique o GitHub Pages pela branch `main`, pasta `/ (root)`.
5. Atualize com `Ctrl+F5`.


## Atualização v2.1
- Destaque visual de atendimento: SIM em verde e NÃO em vermelho.
- Diferenciação visual das tecnologias: Fibra, Rádio, Satélite e Outros.
- Destaque suave das linhas da consulta.
- Estilos preservados na impressão/PDF.
