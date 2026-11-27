# Spec 17 — Mesa da clínica

Status: pending

## Objetivo

O funcionário vê o dashboard, a agenda, a ficha e as mensagens, com a tabela e os filtros de data. O rascunho é editado num modal.

## Fora

O viewport de celular.

## Depende de

[16](16-clinic-auth-staff.md).

## Tarefas

- [ ] `/` mostra saudação com o nome de quem entrou, consultas de hoje segundo `CLOCK_NOW` em São Paulo, pedidos em aberto (`draft` e `waiting_human`) e contagens reais. Sem número de exemplo e sem diagnóstico.
- [ ] `/appointments` usa `DataTable` com presets e intervalo. O formulário de nova consulta abre em modal: paciente, profissional, serviço e `startsAt`. Conflito mostra `slot_taken`.
- [ ] `/patients` lista nome e telefone para secretaria, admin e master. `/patients/[id]` mostra telefone integral, documento mascarado e endereços. Sem campo de diagnóstico. Médico não vê telefone.
- [ ] `/messages` lista casos. `/messages/[id]` tem o fio e o rastro (`destination`, `reason`, `replyCode` traduzido, `params`, `toolResults`). Editar rascunho abre modal. Aprovar publica o texto. `clinical_handoff` não oferece aprovar.
- [ ] `/settings` mostra nome e e-mail. Admin e master alteram `priceCents` de um serviço num modal. Secretaria não vê esse formulário.
- [ ] O `globalSetup` recria a base, grava o documento `12345678900` do João, os três casos dele e um encaixe da Maria. A limpeza ocupa a quinta 16:00 e não entra nas consultas de 11/03/2026.

## Testes

`clinic/e2e/desk.spec.ts`, desktop, sessão da secretaria, salvo onde o papel muda.

- `/` mostra `Helena Rocha`. A contagem de pedidos abertos é pelo menos 2 antes de qualquer aprovação.
- A busca `João` mantém os pedidos dele. `zzzz` tira o encaixe da lista.
- O preset `day` em 12/03/2026 mostra a limpeza às 16:00. O dia 11 não mostra.
- Criar outra limpeza da Maria com a Ana em `2026-03-12T19:00:00.000Z` mostra `slot_taken`.
- A ficha do João mostra o telefone e o documento mascarado, e não mostra `12345678900`.
- No encaixe, o modal grava `Call the patient about today.` e aprovar coloca esse texto no fio. O rastro mostra `squeeze_in_manual`.
- A dor mostra `clinical_handoff` traduzido e não tem botão de aprovar. O texto não contém `mg`.
- Ana vê a limpeza do João e não vê consulta de outro profissional. O caso de encaixe da Maria volta para `/messages`.
- Admin vê o modal de preço. Secretaria não vê.

Comando:

```bash
pnpm --dir clinic check
```

## Pronto quando

O comando passa. A agenda filtra por dia. O rascunho sai de um modal. A fila clínica não é aprovada. O documento integral não aparece para a secretaria.
