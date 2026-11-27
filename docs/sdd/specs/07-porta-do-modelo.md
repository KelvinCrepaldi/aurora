# Spec 07 — Porta do modelo

Status: pending

## Objetivo

A porta devolve extração estruturada. O teste usa um fake sem rede. O payload não carrega ficha nem segredo.

## Fora

Decidir marcação, gravar caso e chamar a rede nos testes.

## Depende de

[04](04-catalogo-e-seed.md) para os nomes do catálogo. O teste unitário da porta não precisa do seed.

## Tarefas

- [ ] `parseExtraction` como em [`../modelo.md`](../modelo.md). Chave a mais, tipo errado ou `intent` fora da lista lança. Chave ausente vira `null`.
- [ ] `buildModelInput(text, catalog)` devolve só `text`, `professionals`, `services` e `insurances`. A função não aceita paciente, documento, telefone ou senha.
- [ ] `ModelPort.completeStructured`. `FakeModel` mapeia as seis frases de [`../00-produto.md`](../00-produto.md) para o objeto cru. Texto desconhecido devolve todas as chaves `null`.
- [ ] `OpenAiCompatibleModel` só é construído com `AI_PROVIDER=openai`. Sem a chave, a primeira chamada rejeita. Com `AI_PROVIDER` ausente ou `fake`, o módulo registra `FakeModel`.
- [ ] O módulo da porta não lê `Profile`, `Address` nem `passwordHash`.

## Testes

Arquivo `api/src/assistant/extraction.spec.ts`. Sem `AppModule` e sem rede.

- Cada uma das seis frases, depois do fake e do parser, produz a extração de `00-produto.md`.
- Texto desconhecido produz todos os campos `null`.
- `parseExtraction` com a chave `diagnosis` lança. `intent: "diagnose"` lança.
- `parseExtraction` de `{ intent: "price", serviceName: "Consulta clínica" }` preenche o resto com `null`.
- O JSON de `buildModelInput` tem exatamente as chaves `text`, `professionals`, `services` e `insurances`.
- As strings `12345678900`, `11999990000` e `Aurora-senha-1` não aparecem nesse JSON quando o catálogo não as contém.

Comando:

```bash
pnpm --dir api test -- --coverage
```

## Commit

`Add a fake model port with structured extraction`

## Pronto quando

O comando passa. Extração com chave a mais não vira objeto aceito. O input do modelo não tem onde colocar documento, telefone ou senha.
