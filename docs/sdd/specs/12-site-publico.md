# Spec 12 — Site público

Status: pending

## Objetivo

O app do paciente mostra a clínica, os profissionais e os serviços sem login, nas três línguas da interface.

## Fora

Login, área logada e o app da clínica. O nome do serviço continua o texto da API.

## Depende de

[11](11-patient-base.md).

## Tarefas

- [ ] `/` apresenta a marca, o horário traduzido a partir de `weekdays_8_18` e links para `/professionals`, `/services`, `/contact`, `/login` e `/signup`.
- [ ] `/professionals` lista nome e a especialidade traduzida (`specialty.dermatology` e as outras) a partir de `GET /api/professionals`.
- [ ] `/services` usa `DataTable`. Mostra nome, duração, preparo e preço. `28000` aparece como moeda do locale ativo. Convênios saem pelo nome da API. Limpeza de pele não lista convênio.
- [ ] `/contact` mostra Rua Augusta, 1200, Consolação, São Paulo, SP, `01304-001` e `(11) 4000-1000`, vindos de `GET /api/clinic`.
- [ ] Essas rotas não exigem sessão e não usam sidemenu.

## Testes

`patient/e2e/site.spec.ts`, desktop, sem login.

- `/` mostra `Clínica Aurora` e o link para `/services`.
- `/services` mostra `Limpeza de pele` e o valor de 28000 no locale `pt` (`R$ 280,00`). `Consulta clínica` mostra `Bradesco` e `SulAmérica`.
- Em `en`, o rótulo da coluna de preço muda e o valor segue o locale. O nome `Limpeza de pele` permanece.
- `/professionals` mostra `Ana Lima` e a tradução de dermatologia, não a chave `dermatology`.
- `/contact` mostra `01304-001`.
- O filtro de texto da tabela esconde `Limpeza de pele` quando a busca é `pediatr`.

Comando:

```bash
pnpm --dir patient check
```

## Commit

`Show the public clinic site in three languages`

## Pronto quando

O comando passa. O preço da limpeza vem do seed e a especialidade não aparece como chave crua.
