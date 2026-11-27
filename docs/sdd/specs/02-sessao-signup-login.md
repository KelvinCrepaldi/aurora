# Spec 02 — Sessão, signup e login

Status: pending

## Objetivo

Cadastro e entrada por cookie. O cadastro já deixa a conta ativa. Sem sessão, usuário, perfil e endereço respondem 401.

## Fora

`AuthorizationModule`, catálogo, agenda, IA, telas e qualquer e-mail de confirmação.

## Depende de

[01](01-harness-e-respostas.md).

## Tarefas

- [ ] Renomear `User.password` para `passwordHash` e adicionar `role` com default `patient` (`patient`, `secretary`, `doctor`, `admin`, `master`). Gerar o client. Atualizar [`api/src/user/user.service.ts`](../../../api/src/user/user.service.ts).
- [ ] Declarar `AuthenticationTypes.user` com `id`, `name`, `email` e `role`, sem o hash.
- [ ] `SessionAuth` estende `SessionCookieProvider`, recarrega o usuário em `validate` e devolve `null` se ele não existir.
- [ ] `CredentialsService.verify` chama `PasswordHasher.verify` antes de decidir. E-mail desconhecido também passa pelo `verify`.
- [ ] `POST /auth/sign-up` público. Corpo: `name`, `email`, `password` (mínimo 8). Responde 201 com `id`, `name`, `email`, `role: "patient"`. Não envia e-mail e não cria estado pendente. E-mail repetido: 409, `errorCode` `email_taken`. Senha curta: 400, `weak_password`.
- [ ] `POST /auth/sign-in` público, 200, cookie e corpo sem hash. Falha: 401, `invalid_credentials`, o mesmo corpo para senha errada e e-mail inexistente, sem cookie.
- [ ] `POST /auth/sign-out` sem sessão: 401. Com sessão: 204.
- [ ] `GET /auth/me` com sessão: 200. Sem sessão: 401.
- [ ] Remover `@Public()` de usuário, perfil e endereço.
- [ ] O helper de teste sobrescreve `PasswordHasher` com `logN: 10`. Um teste entra pela rota real.
- [ ] Cookie padrão da biblioteca em localhost. Não usar `NODE_ENV=production` nos testes.

## Testes

Arquivo `api/test/auth.e2e-spec.ts`.

- Sign-up responde 201, `role` `patient`, sem hash e sem campo de confirmação.
- O mesmo e-mail de novo responde 409 e `email_taken`.
- Senha com 7 caracteres responde 400 e `weak_password`.
- Sign-in certo responde 200 e `set-cookie`.
- Senha errada e e-mail inexistente respondem 401 com o mesmo `errorCode` `invalid_credentials`.
- `GET /auth/me` com cookie responde 200. Sem cookie, 401.
- `GET /user` sem cookie responde 401. Com cookie, 200 e sem hash.
- Sign-out com cookie responde 204 e o `me` seguinte responde 401. Sem cookie, sign-out responde 401.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Add session login without email confirmation`

## Pronto quando

O comando passa, a cobertura segue em 95% ou mais, e não existe envio nem estado de confirmação de e-mail.
