# Portfólio — André Flores

Site pessoal e portfólio profissional desenvolvido com React, TypeScript e Vite, preparado para publicação no GitHub Pages.

## Endereços após a publicação

- Portfólio: `https://v1-andreflores.github.io/`
- Políticas de Privacidade: `https://v1-andreflores.github.io/politica-de-privacidade/`
- Coruja — Sobre filmes e séries: `https://v1-andreflores.github.io/politica-de-privacidade/coruja/`
- Lista de Mercado Fácil: `https://v1-andreflores.github.io/politica-de-privacidade/lista-de-mercado-facil/`
- Finanças em Dia: `https://v1-andreflores.github.io/politica-de-privacidade/financas-em-dia/`

## Parâmetros públicos do Finanças em Dia

- URL: `https://v1-andreflores.github.io/financas-em-dia/configuracoes/mcmv.json`
- Fonte no projeto: `public/financas-em-dia/configuracoes/mcmv.json` (copiada pelo Vite para `dist` sem transformação).
- O arquivo contém apenas regras públicas da linha financiada urbana do Minha Casa, Minha Vida. Não incluir registros pessoais, credenciais, scripts ou configurações privadas.
- Revisar as fontes oficiais antes de alterar os valores; incrementar `revision` em toda alteração, atualizar as datas de revisão e preservar `schemaVersion` enquanto o contrato permanecer compatível. Manter valores em centavos e taxas em pontos-base. As datas são de controle da configuração, não vigência jurídica das normas.
- Validar o JSON e o build antes de publicar. O aplicativo consulta os parâmetros públicos por HTTPS nas versões que incluem o planejamento habitacional; a política descreve o tratamento de dados e esclarece que a disponibilidade dos recursos depende da versão instalada.

## Executar localmente

```bash
npm install
npm run dev
```

## Validar o build

```bash
npm run check
npm run build
npm run preview
```

## Publicar no GitHub Pages

1. Envie os arquivos para a branch `main` do repositório `V1-AndreFlores.github.io`.
2. Em **Settings > Pages**, mantenha **GitHub Actions** como origem da publicação.
3. Aguarde a conclusão do workflow de deploy.

Cada novo `push` na branch `main` executará o build e atualizará o site automaticamente.

## Políticas de privacidade

O projeto mantém uma página central com links para as políticas específicas do Coruja — Sobre filmes e séries, Finanças em Dia e Lista de Mercado Fácil.

As políticas devem ser revisadas sempre que um aplicativo adicionar serviços externos, autenticação online, sincronização em nuvem, analytics, publicidade, crash reporting, integração bancária ou novas permissões do dispositivo.

A estrutura técnica e as regras de manutenção estão registradas em `Referencia_Estrutura_Projeto_Portfolio.md`.
