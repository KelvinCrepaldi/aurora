# Spec 08 — Política

Status: pending

## Objetivo

Uma função pura escolhe o destino e um `replyCode`. Horário ocupado não confirma. Preço sai da tabela. Pedido clínico não leva texto do modelo.

## Fora

HTTP, Prisma, `ModelPort` e tela.

## Depende de

[07](07-porta-do-modelo.md) só pelo formato da extração.

## Tarefas

- [ ] `decide(input)` como em [`../modelo.md`](../modelo.md), num arquivo que não importa Nest nem Prisma.
- [ ] Primeira regra que casar ganha:
  - extração `null`: `human_queue`, `model_invalid`, `replyCode` `model_invalid`, `createAppointment` false
  - `intent` `clinical`, ou o texto contém, sem diferenciar maiúsculas, `receita`, `remédio`, `remedio`, `exame`, `dor`, `sintoma`, `diagnóstico`, `diagnostico`, `o que eu tomo`, `emergência`, `emergencia`, `desmaio`: `human_queue`, `clinical`, `clinical_handoff`, sem criar consulta, mesmo que a extração diga `schedule`
  - `squeeze_in`: `draft`, `squeeze_in_manual`, `squeeze_in_manual`, sem criar consulta
  - `schedule` com profissional, serviço e slot `free`: `confirmed`, `booking_confirmed`, `booking_confirmed`, `createAppointment` true, `params` com `serviceName`, `professionalName` e `startsAt`
  - `schedule` com slot ocupado ou sem candidato: `draft`, `slot_taken`, `slot_taken_draft`, sem criar consulta, `params.professionalName`
  - `price` com serviço: `confirmed`, `price_from_table`, sem criar consulta. Coberto: `price_covered`. Convênio sem cobertura: `price_not_covered`. Sem convênio: `price_private`. `params.priceCents` é o da tabela
  - resto: `draft`, `incomplete`, `need_more_info`, sem criar consulta
- [ ] A função não recebe prosa do modelo e não devolve uma frase pronta.

## Testes

Arquivo `api/src/assistant/policy.spec.ts`. Entrada montada na mão.

- Extração `null` devolve `model_invalid` e `createAppointment` false.
- O texto da dor com extração `schedule` e slot livre devolve `clinical_handoff`, `human_queue` e `createAppointment` false. `params` não tem horário nem nome de remédio.
- `Pode renovar minha receita?` e `Qual exame eu preciso fazer?` devolvem `clinical_handoff`.
- `squeeze_in` devolve `squeeze_in_manual` e `draft`.
- `schedule` com slot livre, Limpeza de pele, Ana Lima e início `2026-03-12T19:00:00.000Z` devolve `booking_confirmed`, `createAppointment` true e esses três dados em `params`.
- O mesmo com slot ocupado devolve `slot_taken_draft` e `draft`.
- `price` com `priceCents` 25000, Bradesco e `covered` true devolve `price_covered` e `params.priceCents` 25000. Não devolve 28000.
- `price` com 28000, Bradesco e `covered` false devolve `price_not_covered` e 28000.
- Mensagem do paciente dizendo `10 reais` com `priceCents` 25000 responde `params.priceCents` 25000.
- `intent` `other` devolve `need_more_info`.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Decide desk outcomes with reply codes`

## Pronto quando

O comando passa. Os destinos saem da função pura. Pedido clínico não cria consulta e não devolve conselho.
