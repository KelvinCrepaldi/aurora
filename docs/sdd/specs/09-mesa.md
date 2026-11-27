# Spec 09 — Mesa

Status: pending

## Objetivo

Uma mensagem abre ou continua um caso, chama a porta, consulta agenda e catálogo, aplica a política e grava `replyCode`. As três frases de demonstração caem em confirmado, rascunho e fila humana.

## Fora

Editar rascunho (spec 10) e telas. Provedor real.

## Depende de

[05](05-agenda.md), [06](06-ficha.md), [07](07-porta-do-modelo.md) e [08](08-politica.md).

## Tarefas

- [ ] Modelos `Case`, `Message` e `Decision` como em [`../modelo.md`](../modelo.md). `Draft` fica para a spec 10.
- [ ] `draft` grava a decisão e uma mensagem de sistema invisível para o paciente. `confirmed` grava a mensagem visível com `replyCode` e, se `createAppointment`, uma consulta `confirmed` do paciente da sessão. `human_queue` grava o `replyCode` visível e o caso em `waiting_human`.
- [ ] `POST /cases/messages` com `{ text, caseId? }` para paciente. `caseId` de outro paciente: 404. Secretaria, admin e master podem enviar `patientId`. Médico: 403. O `patientId` das ferramentas é o da sessão quando quem fala é o paciente. Um id dentro do texto é ignorado.
- [ ] Ordem: `buildModelInput`, `completeStructured`, `parseExtraction`. Parser com erro chama `decide` com extração `null`. Resolver nomes no catálogo, pedir horário com `Clock` e a grade, ler preço e cobertura, `decide`, persistir.
- [ ] As ferramentas não recebem documento, telefone nem hash.
- [ ] Resposta 201 com `caseId`, `destination`, `reason`, `replyCode`, `params`, `facts` e `toolResults`. Sem frase pronta da política.
- [ ] `GET /cases` e `GET /cases/:id`. Paciente só vê os próprios e só mensagens visíveis. Secretaria, admin e master veem o invisível. Médico só vê caso de paciente com consulta sua; senão 404.
- [ ] Nos testes, `Clock` é `2026-03-11T15:00:00.000Z` e a porta é o `FakeModel`.

## Testes

Arquivo `api/test/desk.e2e-spec.ts`, com seed.

- João envia a frase da limpeza. 201, `confirmed`, `booking_confirmed`. `params.startsAt` é o intervalo das 16:00. Existe consulta `confirmed`. O input da porta não contém `12345678900` nem `Aurora-senha-1`.
- A segunda limpeza no mesmo horário devolve `draft` e `slot_taken_draft`, sem outra consulta.
- A frase de encaixe devolve `draft` e `squeeze_in_manual`, sem consulta. João não vê essa mensagem de sistema. A secretaria vê.
- A frase da dor devolve `human_queue`, `clinical_handoff`, caso `waiting_human`, sem consulta. `params` não contém `mg` nem `tome`.
- A frase do Bradesco devolve `confirmed`, `price_covered`, `params.priceCents` 25000 e `insuranceName` `Bradesco`, sem consulta.
- Maria em `GET /cases/:id` do caso do João responde 404.
- Sem cookie, o POST responde 401.
- Um dublê que devolve `{ intent: "schedule", diagnosis: "flu" }` cai em `model_invalid`, sem consulta.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Open a case from a message and store the reply code`

## Pronto quando

O comando passa. Limpeza, encaixe e dor caem nos três destinos. O preço vem da tabela. O modelo não recebe documento nem senha.
