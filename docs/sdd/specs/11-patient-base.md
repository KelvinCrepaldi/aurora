# Spec 11 — Base do app do paciente

Status: pending

## Objetivo

`patient/` existe, verde, com tema claro e escuro, i18n, Zod, modal e tabela. Ainda não há site nem área logada completos.

## Fora

Site público, formulários de login e a área `/account`. App da clínica.

## Depende de

[10](10-rascunho-diff-avaliacao.md). Ler [`../design.md`](../design.md) e [`../i18n.md`](../i18n.md).

## Tarefas

- [ ] Criar `patient/` na raiz, Next.js (App Router, TypeScript) e shadcn, com `package.json` e lockfile só nessa pasta. Sem importar `api/`.
- [ ] Tokens verdes, claro e escuro, como em `design.md`. Tema via `next-themes`.
- [ ] `messages/pt.json`, `messages/en.json` e `messages/es.json` com as chaves mínimas de `i18n.md` que este app já mostra. Teste de paridade dos três arquivos.
- [ ] Header com a marca `Clínica Aurora` e o lugar do botão de perfil. Sem sessão, o botão não aparece.
- [ ] `Dialog` com overlay `bg-black/50` e `backdrop-blur-sm`, e `DataTable` com busca, presets `day`, `week`, `month`, `year` e intervalo. Uma página interna de demonstração pode montar a tabela com três linhas fixas para o teste.
- [ ] Formulário de exemplo com Zod e `react-hook-form` que não envia campo inválido e mostra a mensagem traduzida.
- [ ] Cliente HTTP que lê `errorCode` e traduz. Falha de rede usa `errors.network`. Nenhum componente imprime stack.
- [ ] Encaminhar `/api` para `http://127.0.0.1:3000`. Em produção, a URL vem de variável de ambiente.
- [ ] Playwright em `patient/playwright.config.ts`, `baseURL` `http://localhost:3001`, projetos `desktop` (1280×720) e `mobile` (390×844). `workers: 1`. `webServer` sobe `pnpm --dir ../api run start:e2e` e o Next. Base `api/data/e2e.sqlite`, seed, `AI_PROVIDER=fake`, `CLOCK_NOW=2026-03-11T15:00:00.000Z`.
- [ ] Scripts `check` (Vitest com cobertura de 95%, ignorando `components/ui`, mais Playwright `desktop`) e `check:all` (o mesmo mais o projeto `mobile`).

Não usar o nome "Doctor App" nem a faixa de edição de imagem.

## Testes

`patient/e2e/shell.spec.ts` no desktop, mais o teste de paridade e o de contraste no Vitest.

- O fundo da página no tema claro é `#F4F7F6` e um botão primário tem fundo `#0E7C66` e texto `#FFFFFF`.
- No tema escuro, o título da página não tem a mesma cor computada do fundo.
- Trocar o idioma para `en` mostra o texto inglês de `nav` ou da marca auxiliar, e `es` mostra o espanhol. As três chaves existem.
- A tabela de demonstração filtra pelo texto e pelo preset `day` sem mostrar linha de outro dia.
- O modal de exemplo abre com overlay escuro. O cartão do modal não usa texto da mesma cor do fundo.

Comando:

```bash
pnpm --dir patient check
```

## Commit

`Scaffold the green patient app with theme and i18n`

## Pronto quando

O comando passa com cobertura de pelo menos 95% fora de `components/ui`. As três línguas têm as mesmas chaves.
