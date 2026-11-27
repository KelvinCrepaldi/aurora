# Spec 16 — Login da clínica e funcionários

Status: pending

## Objetivo

Funcionário entra pela página de login. O master cria funcionário num modal e escolhe o papel num select.

## Fora

Dashboard, agenda e mesa. Confirmação de e-mail.

## Depende de

[15](15-clinic-base.md).

## Tarefas

- [ ] `/login` com Zod. Sucesso de `secretary`, `doctor`, `admin` ou `master` vai para `/`. Paciente recebe `staff_role_required` e não entra. Senha errada mostra `invalid_credentials`.
- [ ] `/staff` só para `master`. Os outros papéis recebem a tradução de acesso negado e não veem o formulário. O item de menu `/staff` só aparece para `master`.
- [ ] O botão de criar abre modal com nome, e-mail, senha e select de papel (`secretary`, `doctor`, `admin`). Não existe opção `master` nem `patient`. Salvar chama `POST /api/staff`. `email_taken` e `weak_password` aparecem no modal, traduzidos.
- [ ] A lista de funcionários usa `DataTable` com busca por nome. Médico mostra a especialidade traduzida quando o usuário já é profissional.
- [ ] Não há confirmação de e-mail. A conta criada entra em seguida no `/login`.

## Testes

`clinic/e2e/staff.spec.ts`, desktop.

- A secretaria entra e não vê o item `/staff`. Abrir `/staff` não mostra o botão de criar.
- O master abre o modal. O select tem três papéis e não tem `master`. Criar `secretary` com e-mail novo fecha o modal e a linha aparece na tabela.
- Repetir o e-mail mostra `email_taken` dentro do modal.
- Sair e entrar com o funcionário novo abre `/`.
- O paciente em `/login` vê `staff_role_required`.
- O overlay do modal é escuro e o texto do título do modal não é da cor do fundo do cartão.

Comando:

```bash
pnpm --dir clinic check
```

## Commit

`Let the master create staff from a modal`

## Pronto quando

O comando passa. Só o master cria funcionário. O papel sai de um select. A conta nova não espera e-mail.
