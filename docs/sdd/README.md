# SDD — secretaria da Clínica Aurora

Este diretório é o contrato. Cada arquivo em [`specs/`](specs/) é um passo. Quem executa uma spec implementa, testa, corrige, marca as tarefas e faz o commit. Depois para.

A documentação descreve o que fazer. Ela não implementa a clínica.

## Onde fica cada coisa

A raiz é o git. Os comandos rodam a partir dela.

| Diretório | Papel |
| --- | --- |
| `api/` | API Nest. Sobe no servidor da API. |
| `patient/` | Site e área do paciente. Nasce na spec 11. Sobe no servidor do paciente. |
| `clinic/` | App dos funcionários. Nasce na spec 15. Sobe no servidor da clínica. |
| `docs/sdd/` | Estes passos. Não vai para deploy. |
| `.cursor/` | Skills do Nest. Não mover, não copiar para dentro dos apps, não criar outro `AGENTS.md`. |

Não existe `package.json` na raiz e não existe `pnpm-workspace.yaml`. Nenhum app importa arquivo de outro. A ligação é HTTP.

## Como executar uma spec

1. Leia este arquivo, [`00-produto.md`](00-produto.md) e [`modelo.md`](modelo.md). Se a spec citar tela ou cópia, leia também [`design.md`](design.md) e [`i18n.md`](i18n.md).
2. Leia a spec pedida e as listadas em **Depende de**. Não implemente a seguinte.
3. Siga as skills da raiz quando a spec citar Nest: `.cursor/skills/nestjs-auth`, `.cursor/skills/nestjs-feature`, `.cursor/skills/nestjs-testing`, `.cursor/skills/nestjs-data`.
4. Implemente só as tarefas da spec. Identificadores, comentários, rotas e `errorCode` ficam em inglês. Português, inglês e espanhol aparecem nos arquivos de idioma e no conteúdo de catálogo já semeado.
5. Rode o comando da spec. Se falhar, corrija e rode de novo até passar.
6. A cobertura do pacote tocado fica em pelo menos 95% em statements, branches, functions e lines. Fora da conta: `api/src/generated/**` e `components/ui/**` do shadcn.
7. Marque cada tarefa da spec com `[x]` e troque `Status: pending` por `Status: done`.
8. Faça um commit em inglês simples, no imperativo, só com os arquivos desse passo. Não inclua `.env`, `node_modules` nem bancos locais.
9. Pare.

Mensagem de commit: uma frase curta. Exemplo: `Add session login without email confirmation`.

Se um teste antigo quebrar por causa do passo, atualize o teste para o contrato novo. Não baixe o limiar de cobertura e não enfraqueça o contrato.

## Ordem

| Spec | Arquivo | Comando | Fecha |
| --- | --- | --- | --- |
| 01 | [01-harness-e-respostas.md](specs/01-harness-e-respostas.md) | `pnpm --dir api test -- --coverage` | Resposta sem senha e cobertura |
| 02 | [02-sessao-signup-login.md](specs/02-sessao-signup-login.md) | `pnpm --dir api test -- --coverage` | Sessão, sem confirmação de e-mail |
| 03 | [03-rbac.md](specs/03-rbac.md) | `pnpm --dir api test -- --coverage` | Papéis, inclusive master |
| 04 | [04-catalogo-e-seed.md](specs/04-catalogo-e-seed.md) | `pnpm --dir api test -- --coverage` | Catálogo e seed |
| 05 | [05-agenda.md](specs/05-agenda.md) | `pnpm --dir api test -- --coverage` | Agenda |
| 06 | [06-ficha.md](specs/06-ficha.md) | `pnpm --dir api test -- --coverage` | Ficha |
| 07 | [07-porta-do-modelo.md](specs/07-porta-do-modelo.md) | `pnpm --dir api test -- --coverage` | Porta do modelo |
| 08 | [08-politica.md](specs/08-politica.md) | `pnpm --dir api test -- --coverage` | Política por replyCode |
| 09 | [09-mesa.md](specs/09-mesa.md) | `pnpm --dir api test -- --coverage` | Mesa |
| 10 | [10-rascunho-diff-avaliacao.md](specs/10-rascunho-diff-avaliacao.md) | `pnpm --dir api test -- --coverage` | Diff e avaliação |
| 11 | [11-patient-base.md](specs/11-patient-base.md) | `pnpm --dir patient check` | Base verde do paciente |
| 12 | [12-site-publico.md](specs/12-site-publico.md) | `pnpm --dir patient check` | Site público |
| 13 | [13-patient-auth.md](specs/13-patient-auth.md) | `pnpm --dir patient check` | Entrar, cadastrar e perfil |
| 14 | [14-patient-area.md](specs/14-patient-area.md) | `pnpm --dir patient check` | Área do paciente |
| 15 | [15-clinic-base.md](specs/15-clinic-base.md) | `pnpm --dir clinic check` | Base azul da clínica |
| 16 | [16-clinic-auth-staff.md](specs/16-clinic-auth-staff.md) | `pnpm --dir clinic check` | Login e criação de funcionário |
| 17 | [17-clinic-desk.md](specs/17-clinic-desk.md) | `pnpm --dir clinic check` | Mesa da clínica |
| 18 | [18-mobile.md](specs/18-mobile.md) | `pnpm --dir patient check:all && pnpm --dir clinic check:all` | Os dois apps no celular |

`check` roda Vitest com cobertura e Playwright no projeto `desktop`. `check:all` faz o mesmo e inclui o projeto `mobile`.

## O que não entra em spec nenhuma

Prontuário, medicamentos como módulo, documentos como módulo, finanças, app nativo, segunda clínica, WhatsApp, SSE, confirmação de e-mail e teste que chame um provedor de IA. Itens desabilitados do menu da clínica existem só como navegação inativa, a partir da spec 15.
