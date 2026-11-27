# Spec 04 — Catálogo e seed

Status: pending

## Objetivo

A Clínica Aurora, os profissionais, os serviços, os convênios e os usuários de [`../00-produto.md`](../00-produto.md) existem na base. Leitura é pública. Escrita do catálogo é de `admin` e `master`.

## Fora

Agenda, mesa, IA e telas.

## Depende de

[03](03-rbac.md).

## Tarefas

- [ ] Modelos `Clinic`, `Professional`, `Service`, `Insurance` e `ServiceInsurance` como em [`../modelo.md`](../modelo.md). `specialty` guarda a chave em inglês.
- [ ] `api/prisma/seed.ts` idempotente com a senha `Aurora-senha-1`, os oito usuários (incluindo `master@clinica-aurora.test`), os três profissionais, os dois convênios, os quatro serviços e as coberturas. Rodar duas vezes não duplica.
- [ ] Script `db:seed` em `api/package.json`.
- [ ] `GET /clinic`, `GET /professionals`, `GET /services` e `GET /insurances` públicos. Serviço traz `priceCents`, `durationMinutes`, `preparation` e `insuranceNames`. Profissional traz `specialty` em inglês.
- [ ] `POST /services`, `PATCH /services/:id`, `POST /insurances` e `PUT /services/:id/insurances` para `admin` e `master`. Paciente, secretaria e médico recebem 403. Sem sessão, 401.
- [ ] `seedClinic(app)` no helper de teste.

Particular não vira linha de convênio.

## Testes

Arquivo `api/test/catalog.e2e-spec.ts`.

- `GET /services` sem cookie inclui `Limpeza de pele` com `durationMinutes` 60, `priceCents` 28000 e `insuranceNames` vazio.
- `Consulta clínica` vem com `priceCents` 25000 e os nomes `Bradesco` e `SulAmérica`.
- `Consulta pediátrica` inclui `SulAmérica` e não inclui `Bradesco`.
- `GET /professionals` inclui Ana Lima com `specialty` `dermatology`, Bruno Costa `general_practice` e Clara Nunes `pediatrics`.
- `GET /clinic` traz `Clínica Aurora`, `(11) 4000-1000` e `01304-001`.
- `POST /services` sem cookie responde 401. Com a secretaria, 403. Com o admin, 201.
- O master também cria um serviço e recebe 201.
- `seedClinic` de novo não cria outra `Limpeza de pele`.
- O login de `master@clinica-aurora.test` responde `role` `master`.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Seed the clinic catalog and public read endpoints`

## Pronto quando

O comando passa e `pnpm --dir api db:seed` numa base vazia cria o conjunto uma vez só.
