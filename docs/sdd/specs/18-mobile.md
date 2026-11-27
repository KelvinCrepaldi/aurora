# Spec 18 — Mobile

Status: pending

## Objetivo

Os dois apps cabem num viewport de 390×844. O header do paciente vira menu. O sidemenu da clínica vira sheet. A mesa deixa de ficar lado a lado.

## Fora

App nativo.

## Depende de

[17](17-clinic-desk.md). Os projetos Playwright `mobile` já existem desde as specs 11 e 15.

## Tarefas

- [ ] Abaixo de 768px, no paciente, os links do header ficam atrás de um botão `Open menu`. O botão de perfil continua visível.
- [ ] Abaixo de 768px, na clínica, a sidebar não ocupa coluna. `Open menu` abre o sheet com os itens, inclusive os desabilitados, e o perfil no fim do sheet.
- [ ] Em `/messages/[id]` da clínica, o fio e o rastro ficam um abaixo do outro. O topo do rastro fica abaixo do topo do fio.
- [ ] Site, login, ficha do paciente e dashboard da clínica não criam scroll horizontal no `body`.
- [ ] Texto de botão primário e título continuam com cor diferente do fundo nos dois temas, no viewport estreito.

## Testes

`patient/e2e/mobile.spec.ts` e `clinic/e2e/mobile.spec.ts`, projeto `mobile`.

- `/services` sem login mostra o preço de 28000 e o `body` não tem scroll horizontal.
- `/signup` do paciente cabe na largura. O título do formulário não tem a cor do fundo.
- Login de João. `/account/chart` mostra `12345678900`. `/account/appointments` mostra `Limpeza de pele`. O menu do header abre e mostra o link de mensagens.
- Login da secretaria. `Open menu` revela Appointments e Medications com `aria-disabled="true"`. O perfil está no fim do sheet.
- O caso do encaixe mostra o fio e, abaixo, o rastro com `squeeze_in_manual`.
- Trocar o idioma para `en` no sheet traduz o item de agenda.

Comando:

```bash
pnpm --dir patient check:all && pnpm --dir clinic check:all
```

## Commit

`Stack the patient and clinic apps on a narrow screen`

## Pronto quando

O comando passa nos dois apps, com cobertura de pelo menos 95% e os projetos desktop e mobile verdes. No celular, o menu do paciente abre no header, o da clínica abre no sheet, e a mesa empilha.
