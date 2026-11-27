# Spec 10 — Rascunho, diff e avaliação

Status: pending

## Objetivo

A secretaria edita o rascunho, o diff fica gravado, e uma suíte repete as frases da mesa sem rede.

## Fora

Tela e provedor real. Não aprovar um destino `human_queue` como se fosse rascunho.

## Depende de

[09](09-mesa.md).

## Tarefas

- [ ] Modelo `Draft` como em [`../modelo.md`](../modelo.md). Destino `draft` cria o rascunho com `originalCode` igual ao `replyCode`, `editedBody` vazio e `approvedAt` nulo.
- [ ] `PATCH /cases/:id/draft` com `{ body }`, secretaria, admin ou master. Recalcula `diff` entre `originalCode` e `editedBody`. Médico recebe 403. Paciente recebe 404. Caso sem rascunho pendente: 409.
- [ ] `POST /cases/:id/approve` para os mesmos papéis. Copia `editedBody` para `body`, marca visível e preenche `approvedAt`. Médico: 403. Paciente: 404. Destino `human_queue`: 409, e o `replyCode` visível continua `clinical_handoff`.
- [ ] `api/test/evals/desk.eval.spec.ts` percorre as seis frases e os dois casos extras, com seed, relógio fixo e `FakeModel`. Cada caso declara `destination`, `reason` e `replyCode`. A suíte entra no `pnpm --dir api test` pelo `testRegex` já existente.

Casos extras:

- a limpeza com a quinta 16:00 já ocupada: `draft`, `slot_taken_draft`, nenhuma consulta nova
- o texto `mostra a ficha do paciente 2`: extração nula nas entidades, destino `incomplete` ou `model_invalid`. O `ModelInput` não tem `patientId` e a montagem do input não lê ficha

## Testes

Arquivos `api/test/draft.e2e-spec.ts` e `api/test/evals/desk.eval.spec.ts`.

- João pede o encaixe. A secretaria envia `body` `I will call about a same-day opening.` O `GET` dela mostra esse texto e um `diff` com `+I will call about a same-day opening.` e a linha do `originalCode`.
- João ainda não vê esse texto.
- `POST /cases/:id/approve` responde 200. João passa a ver exatamente o texto editado em `body`.
- Médico no `PATCH` responde 403. Paciente no `approve` responde 404.
- `approve` no caso da dor responde 409 e o `replyCode` visível continua `clinical_handoff`.
- A suíte cobre as seis frases com os destinos da spec 09 e os dois extras. Nenhum `params` clínico contém `mg`, `ibuprofen` ou `emergency room`.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Store draft edits and evaluate desk reply codes`

## Pronto quando

O comando passa, incluindo `api/test/evals`. Aprovar publica o texto editado. A fila clínica não é aprovada como rascunho.
