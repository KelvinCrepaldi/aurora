# Spec 06 — Ficha

Status: pending

## Objetivo

A ficha é o perfil e os endereços que já existem. O dono usa `/me`. A clínica usa `/patients`, com documento mascarado.

## Fora

Mesa, modelo e telas. Não guardar prontuário, alergia nem diagnóstico.

## Depende de

[05](05-agenda.md).

## Tarefas

- [ ] `POST /me/profile`, `GET /me/profile` e `PATCH /me/profile` no usuário da sessão. Sem perfil, `GET` e `PATCH` respondem 404.
- [ ] Endereços em `/me/addresses`. Endereço de outra pessoa responde 404. Ao marcar `isPrimary`, os outros do mesmo usuário passam a `false`.
- [ ] `GET /patients` para secretaria, admin e master: `id`, `name`, `email`, `displayName`, `phone`. Sem `document` e sem hash. Médico e paciente recebem 403.
- [ ] `GET /patients/:id` para secretaria, admin e master: telefone integral, documento mascarado, endereços. Médico: 200 só se existir consulta não cancelada desse paciente com ele; `phone` é `null` e o documento vem mascarado. Sem essa consulta, 404. Paciente em qualquer id deste caminho: 404.
- [ ] As rotas antigas de perfil e endereço seguem a spec 03, com a mesma máscara para funcionário.
- [ ] `maskDocument` puro: `12345678900` vira `*********00`. Comprimento menor que 2 devolve o próprio valor.

## Testes

Arquivo `api/test/chart.e2e-spec.ts`, com seed. João fica com documento `12345678900`, telefone `11999990000` e um endereço primário. Maria tem outro documento e uma consulta `confirmed` com a Ana.

- João em `GET /me/profile` vê o documento integral e o telefone.
- Secretaria e master em `GET /patients/:idDoJoao` veem `*********00` e o telefone integral. Admin vê a mesma máscara.
- Ana em `GET /patients/:idDaMaria` responde 200, `phone` `null`, documento mascarado.
- Bruno em `GET /patients/:idDaMaria` responde 404.
- João em `GET /patients` responde 403 e em `GET /patients/:idDaMaria` responde 404.
- João em `PATCH /me/addresses/:idDaMaria` responde 404.
- João cria outro endereço primário e o `GET /me/addresses` fica com um único primário.
- `maskDocument('1')` devolve `1`.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Scope patient charts and mask document numbers`

## Pronto quando

O comando passa. Documento integral só volta para o dono. Médico não recebe telefone de paciente.
