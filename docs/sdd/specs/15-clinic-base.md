# Spec 15 — Base do app da clínica

Status: pending

## Objetivo

`clinic/` existe, azul, com sidemenu e o perfil no rodapé. Paciente não permanece neste app.

## Fora

Login completo, criação de funcionário e as páginas de agenda, ficha e mensagens. O app do paciente não é alterado.

## Depende de

[14](14-patient-area.md). Ler [`../design.md`](../design.md) e [`../i18n.md`](../i18n.md).

## Tarefas

- [ ] Criar `clinic/` na raiz, Next.js e shadcn, pacote próprio, sem importar `api/` nem `patient/`.
- [ ] Tokens azuis, claro e escuro. Sidemenu com Dashboard, Appointments, Patients, Messages, Medications, Documents, Finances e Settings. Os três do meio ficam `aria-disabled="true"` e não navegam.
- [ ] Perfil no rodapé do sidemenu: link de configurações, select de tema, select de idioma e sair.
- [ ] Os mesmos padrões de `DataTable`, modal, Zod e cliente de `errorCode`, implementados de novo dentro de `clinic/`.
- [ ] `messages/pt.json`, `en.json` e `es.json` com paridade, incluindo `nav` dos itens desabilitados e `errors.staff_role_required`.
- [ ] Playwright em `http://localhost:3002`. `webServer` sobe a API na 3000 e este Next na 3002. Mesma base `api/data/e2e.sqlite`, `AI_PROVIDER=fake` e `CLOCK_NOW`. `workers: 1`.
- [ ] Scripts `check` e `check:all` iguais aos do paciente: Vitest a 95% fora de `components/ui`, Playwright desktop, e `check:all` inclui mobile.
- [ ] Sessão `patient` é encerrada e a tela mostra `staff_role_required`.

## Testes

`clinic/e2e/shell.spec.ts`, desktop, sessão da secretaria, mais paridade e contraste no Vitest.

- O botão primário tem fundo `#1A6AA8` e texto `#FFFFFF`. No tema escuro, o título não tem a cor do fundo.
- A sidebar lista os oito itens. Medications, Documents e Finances não mudam a URL.
- O bloco de perfil está abaixo do último item do menu, não num canto superior da página.
- Trocar o idioma para `es` traduz `nav.appointments`. As três árvores têm as mesmas chaves.
- Login do paciente, quando a tela de login já existir nesta spec como formulário mínimo, mostra `staff_role_required` e não abre `/`.

Comando:

```bash
pnpm --dir clinic check
```

## Commit

`Scaffold the blue clinic app with a side menu`

## Pronto quando

O comando passa. O menu é lateral, o perfil fica embaixo e o paciente não entra.
