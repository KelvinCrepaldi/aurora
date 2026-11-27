# Modelo de dados

SQLite via Prisma, schema em [`api/prisma/schema.prisma`](../../api/prisma/schema.prisma). Cada spec cria só as colunas da sua fatia. Preço é `Int` em centavos. Consulta é `DateTime` em UTC.

## User (spec 02)

Campos atuais: `id`, `name`, `email`, `password`, `profile`, `addresses`.

A spec 02 renomeia `password` para `passwordHash` e adiciona `role`, default `patient`: `patient`, `secretary`, `doctor`, `admin`, `master`.

Nenhuma resposta inclui `password` nem `passwordHash`.

## Profile e Address

Já existem. A spec 06 muda quem lê e como documento e telefone saem. Não criar outra ficha.

Documento:

- o paciente dono recebe o valor integral
- `secretary`, `admin` e `master` recebem máscara: tudo `*`, exceto os dois últimos caracteres
- `doctor` não recebe a ficha com documento legível; quando a rota permitir o detalhe, `document` vem mascarado e `phone` vem `null`

Telefone de terceiro: visível para `secretary`, `admin` e `master`. `null` para `doctor`.

## Clinic, Professional, Service, Insurance (spec 04)

`Clinic`: `id`, `name`, `phone`, `email`, `hours`, `street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`. Uma linha.

`Professional`: `id`, `userId` único, `specialty` (`dermatology`, `general_practice`, `pediatrics`), `clinicId`.

`Insurance`: `id`, `name` único.

`Service`: `id`, `name` único, `durationMinutes`, `priceCents`, `preparation` opcional, `clinicId`.

`ServiceInsurance`: par único `serviceId` + `insuranceId`. Linha presente significa cobertura. Sem coparticipação.

## Appointment (spec 05)

`id`, `professionalId`, `serviceId`, `patientId`, `startsAt`, `endsAt`, `status` (`held`, `confirmed`, `cancelled`), `createdAt`, `updatedAt`.

O mesmo profissional não tem dois `held` ou `confirmed` com intervalo cruzado. Cancelado não ocupa. `endsAt` é o início mais `durationMinutes`.

## Clock (spec 05)

`Clock.now(): Date`. Produção usa o relógio real. `CLOCK_NOW` fixa o valor quando a variável existe. Teste substitui o provedor.

## ModelPort (spec 07)

```ts
completeStructured(input: ModelInput): Promise<unknown>
```

`ModelInput` só tem `text`, `professionals` (`id`, `name`), `services` (`id`, `name`) e `insurances` (`id`, `name`). Sem usuário, ficha, documento, telefone ou senha.

Extração:

- `intent`: `schedule`, `reschedule`, `cancel`, `price`, `clinical`, `squeeze_in`, `other` ou `null`
- `professionalName`, `serviceName`, `insuranceName`: string ou `null`
- `weekday`: `mon` até `sun` ou `null`
- `dayPart`: `morning`, `afternoon`, `evening` ou `null`

Chave desconhecida ou tipo errado faz o parser falhar. Campo ausente vira `null`.

## Policy (spec 08)

Função pura `decide(input): PolicyDecision`. Sem Nest e sem Prisma.

Saída:

- `destination`: `confirmed`, `draft` ou `human_queue`
- `reason`: o código abaixo ou `null`
- `replyCode`: string
- `params`: objeto JSON só com dados de catálogo e horário (`serviceName`, `professionalName`, `startsAt`, `priceCents`, `insuranceName`)
- `createAppointment`: boolean

`reason` fechados: `clinical`, `squeeze_in_manual`, `slot_taken`, `price_from_table`, `booking_confirmed`, `model_invalid`, `incomplete`.

O texto livre do modelo não entra em `params` nem numa frase pronta.

## Case, Message, Decision, Draft (specs 09 e 10)

`Case`: `id`, `patientId`, `status` (`open`, `waiting_human`, `closed`), `createdAt`, `updatedAt`.

`Message`: `id`, `caseId`, `author` (`patient`, `staff`, `system`), `body` (texto livre ou `null`), `replyCode` (ou `null`), `paramsJson`, `visibleToPatient`, `createdAt`.

`Decision`: `id`, `caseId`, `messageId`, `destination`, `reason`, `replyCode`, `paramsJson`, `factsJson`, `toolResultsJson`, `createdAt`.

`Draft`: `id`, `decisionId` único, `caseId`, `originalCode`, `editedBody`, `diff`, `editorId` opcional, `approvedAt` opcional, `updatedAt`.

`diff` é texto unificado entre `originalCode` e `editedBody`. Rascunho pendente deixa a mensagem de sistema com `visibleToPatient = false`. Aprovar copia `editedBody` para `body`, marca visível e preenche `approvedAt`. `confirmed` já nasce visível, com `replyCode` e sem rascunho. `human_queue` grava `replyCode` visível e o caso em `waiting_human`.

Paciente só vê os próprios casos e só mensagens visíveis. `secretary`, `admin` e `master` veem o rascunho. `doctor` só vê caso de paciente com consulta sua.
