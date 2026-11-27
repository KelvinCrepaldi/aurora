# Spec 01 — Harness e respostas sem senha

Status: pending

## Objetivo

O teste sobe a API como `api/src/main.ts`, num SQLite temporário, a resposta de usuário não traz senha, e a cobertura do `api/` fica em pelo menos 95%.

## Fora

Login, papéis, catálogo, agenda, IA e telas. Não renomear a coluna `password`. Não tirar `@Public()`.

## Depende de

Nenhuma. Ler [`../00-produto.md`](../00-produto.md) e [`../modelo.md`](../modelo.md).

## Tarefas

- [ ] Criar `api/src/app.configure.ts` com `configureApp(app)` e mover para lá o `enableShutdownHooks` e o `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`) que hoje estão só em [`api/src/main.ts`](../../../api/src/main.ts). `main.ts` chama `configureApp`.
- [ ] Criar `api/test/create-test-app.ts`: um SQLite novo por arquivo de teste, `DATABASE_URL` definido antes do import dinâmico de `AppModule`, `prisma db push`, `configureApp`, `app.init()`, e `close` que encerra o app e apaga o arquivo.
- [ ] Trocar [`api/test/app.e2e-spec.ts`](../../../api/test/app.e2e-spec.ts) para usar esse helper.
- [ ] `UserResponse` em [`api/src/user/user.dto.ts`](../../../api/src/user/user.dto.ts) fica com `id`, `name`, `email`. Os handlers devolvem o objeto mapeado, não o registro do Prisma. Perfil e endereço também saem pelas classes de resposta, sem `password` nem `passwordHash`.
- [ ] Erros de validação usam `errorCode: "validation_failed"`.
- [ ] Em `api/jest.config.ts`, `coverageThreshold` global de 95 em statements, branches, functions e lines. `collectCoverageFrom` cobre `src/**/*.ts` e ignora `src/generated/**`.

## Testes

- `GET /user` responde 200. Se houver linha, o objeto não tem `password` nem `passwordHash`.
- `POST /user` com `name`, `email` e `password` responde 201, com `id`, `name`, `email` e sem hash.
- `GET /user/:id` desse usuário responde 200 no mesmo formato.
- `POST /user` com campo desconhecido responde 400 e `errorCode` `validation_failed`.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Hide password hashes and enforce API coverage`

## Pronto quando

O comando passa com cobertura de pelo menos 95% e as tarefas estão marcadas.
