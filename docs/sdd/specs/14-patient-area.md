# Spec 14 — Área do paciente

Status: pending

## Objetivo

O paciente vê as próprias consultas, a própria conversa e a própria ficha. A ficha de outra pessoa não aparece.

## Fora

Viewport de celular e o app da clínica.

## Depende de

[13](13-patient-auth.md).

## Tarefas

- [ ] `/account` resume o próximo horário e links para consultas, mensagens e ficha.
- [ ] `/account/appointments` usa `DataTable` com as consultas do paciente: serviço, profissional, data e status. Filtros de texto, dia, semana, mês, ano e intervalo. O `globalSetup` cria a limpeza do João com a Ana e uma consulta `confirmed` da Maria com o Bruno em `2026-03-13T19:00:00.000Z`.
- [ ] `/account/messages` lista os casos do paciente. Mensagem com `replyCode` é traduzida no locale ativo. `body` de rascunho invisível não aparece. O compositor envia `POST /api/cases/messages`.
- [ ] `/account/chart` mostra o documento integral do João (`12345678900`), o telefone e os endereços. Editar telefone e criar endereço abrem modal. `?userId=` é ignorado.
- [ ] O `globalSetup` grava o documento do João, os três casos (limpeza confirmada, encaixe em rascunho, dor na fila) e não depende de outro arquivo ter aprovado o encaixe.

## Testes

`patient/e2e/account.spec.ts`, desktop.

- João vê `Limpeza de pele` e `Ana Lima`, e não vê `Maria Lopes` nem `Bruno Costa`.
- O preset `day` em 12/03/2026 mostra a limpeza. O preset `day` em 11/03/2026 não mostra.
- A dor mostra `desk.clinical_handoff` no locale ativo e não mostra `mg`.
- Enviar de novo a frase de encaixe não mostra o rascunho para o João.
- Enviar a frase do Bradesco mostra o preço 25000 formatado no locale e o nome `Bradesco`.
- A ficha mostra `12345678900`. Com `?userId=` da Maria, o documento continua o do João.
- Maria vê a consulta com Bruno e não vê a limpeza do João.
- O modal de endereço abre com overlay escuro. Salvar um endereço primário deixa um único primário na lista.

Comando:

```bash
pnpm --dir patient check
```

## Pronto quando

O comando passa. João não vê a agenda nem o documento da Maria. A resposta de preço usa o valor da tabela e a língua ativa.
