# Spec 03 — RBAC

Status: pending

## Objetivo

Os cinco papéis limitam as rotas. `master` é o único que cria funcionário e muda papel. Ficha alheia para quem não é da clínica responde 404.

## Fora

Catálogo, agenda, mesa e telas. O `master` não ganha atalho em `before()` que pule a máscara de documento.

## Depende de

[02](02-sessao-signup-login.md). Matriz em [`../00-produto.md`](../00-produto.md).

## Tarefas

- [ ] Instalar `@nestjs/authorization` se faltar. Importar `AuthorizationModule.forRoot()` depois de `AuthenticationModule`.
- [ ] `SessionAuth.validate` devolve `role`.
- [ ] Políticas: listar usuários só `secretary`, `admin` e `master`; ler ou alterar um usuário se for o próprio ou se o papel for `secretary`, `admin` ou `master`; apagar usuário só `master`.
- [ ] Perfil e endereço: o `userId` da URL é o próprio, ou o papel é `secretary`, `admin` ou `master`. `doctor` em ficha de outra pessoa responde 404.
- [ ] `POST /staff` com `name`, `email`, `password` e `role` (`secretary`, `doctor` ou `admin`). Só `master`. Papel fora dessa lista: 400, `validation_failed`. `patient` e os outros funcionários: 403.
- [ ] `PATCH /staff/:id/role` só `master`, mesmos três papéis. Ninguém atribui `master` por essa rota. `admin` recebe 403.
- [ ] Cada handler autenticado tem `@Can`, `@Can.Anyone()` ou `@Public()`. `GET /auth/me` usa `@Can.Anyone()`.
- [ ] Usuários de teste com papel específico nascem no arrange, pela base. O sign-up público continua criando só `patient`.

## Testes

Arquivo `api/test/rbac.e2e-spec.ts`. Arrange: pacientes A e B, secretaria, médico, admin e master, cada um com sessão. A e B têm perfil.

- Sem cookie, `GET /user/1` responde 401.
- Paciente em `GET /user` responde 403.
- Secretaria em `GET /user` responde 200, sem hash.
- Master apaga um usuário de teste e responde 200. Admin no mesmo `DELETE` responde 403.
- Paciente A em `GET /user/:idDeB/profile` responde 404. No próprio perfil, `GET` e `PATCH` respondem 200.
- Secretaria lê o perfil de A e responde 200. Médico lê o perfil de A e responde 404.
- Paciente A em `POST /user/:idDeB/address` responde 404.
- `POST /staff` do master com papel `secretary` responde 201 e `role` `secretary`. O mesmo POST do admin responde 403. O POST com papel `master` responde 400.
- `PATCH /staff/:id/role` do master para `doctor` responde 200. O admin recebe 403.
- `GET /auth/me` de cada papel responde 200 com o próprio `role`.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Restrict routes by role and let master create staff`

## Pronto quando

O comando passa. Paciente não lista usuários. Só o master cria funcionário e muda papel. A aplicação sobe sem handler autenticado sem checagem.
