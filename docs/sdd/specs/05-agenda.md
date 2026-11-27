# Spec 05 — Agenda

Status: pending

## Objetivo

Consulta pode ser segurada, confirmada, remarcada e cancelada. Dois horários do mesmo profissional não se cruzam. O paciente só marca para si.

## Fora

Mesa, modelo e telas.

## Depende de

[04](04-catalogo-e-seed.md). Grade em [`../00-produto.md`](../00-produto.md).

## Tarefas

- [ ] Modelo `Appointment` como em [`../modelo.md`](../modelo.md).
- [ ] Provedor `Clock`. Sem `CLOCK_NOW`, usa o relógio real. Com a variável, devolve esse instante.
- [ ] `POST /appointments` com `professionalId`, `serviceId` e `startsAt`. Paciente não envia `patientId`; se enviar, 403. Secretaria, admin e master enviam `patientId` de um `patient`. Médico recebe 403. Status inicial `held`. Conflito: 409, `errorCode` `slot_taken`.
- [ ] Confirmar, remarcar e cancelar: dono paciente, secretaria, admin ou master. Médico recebe 403. Consulta de outro paciente, para o paciente, responde 404. Conflito na remarcação responde 409 e o horário anterior permanece.
- [ ] `GET /appointments?from&to&professionalId=`. Paciente vê só as próprias. Médico vê só as do seu profissional. Secretaria, admin e master veem o intervalo.
- [ ] Resposta sem hash: ids, nomes, `startsAt`, `endsAt`, `status`.

O teste fixa `Clock` em `2026-03-11T15:00:00.000Z`. Os horários deste passo vão explícitos no JSON.

## Testes

Arquivo `api/test/appointments.e2e-spec.ts`, com seed.

- João cria limpeza com Ana Lima em `2026-03-12T19:00:00.000Z`. 201, `held`, fim uma hora depois, `patientId` do João.
- João enviando `patientId` da Maria recebe 403 e nada é gravado.
- Secretaria cria consulta da Maria com Bruno no mesmo instante. 201.
- Segunda consulta da Ana cruzando a do João responde 409 e `slot_taken`.
- Confirmar a do João responde 200 e `confirmed`.
- Remarcar para `2026-03-13T19:00:00.000Z` responde 200. Uma remarcação em cima de outra consulta confirmada da Ana responde 409 e o `GET` mostra o horário que já estava salvo.
- Cancelar responde 200. Uma nova consulta no intervalo antigo responde 201.
- Ana no `GET` vê só as dela. Bruno não vê a da Ana. João não vê a da Maria.
- João cancela a consulta da Maria e recebe 404.
- Sem cookie, o POST responde 401.
- Master cria uma consulta para João e recebe 201.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Book appointments without overlapping a professional`

## Pronto quando

O comando passa. Conflito é 409 com `slot_taken`. Paciente não marca para outra pessoa. Médico não cria consulta.
