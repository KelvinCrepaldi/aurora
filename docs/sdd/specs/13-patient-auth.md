# Spec 13 — Entrar, cadastrar e perfil do paciente

Status: pending

## Objetivo

O paciente entra e se cadastra em páginas. O perfil fica no canto superior direito. Funcionário não permanece neste app.

## Fora

A área `/account` completa (spec 14) e o app da clínica. Cadastro não pede código de e-mail.

## Depende de

[12](12-site-publico.md).

## Tarefas

- [ ] `/login` com Zod. Sucesso de `patient` vai para `/account`. `invalid_credentials` mostra a tradução e fica na página.
- [ ] `/signup` é página, não modal. Nome, e-mail e senha. Sucesso cria `patient` e segue para `/account`. `email_taken` e `weak_password` aparecem traduzidos. Não há etapa de confirmar e-mail.
- [ ] Sessão cujo `role` não é `patient` é encerrada e a tela mostra `errors.patient_role_required`. `/account` não abre.
- [ ] Sem sessão, `/account` redireciona para `/login`.
- [ ] Com sessão de paciente, o botão de perfil no header abre perfil, select de tema, select de idioma e sair. Sair chama `POST /api/auth/sign-out` e volta para `/login`.

## Testes

`patient/e2e/access.spec.ts`, desktop.

- `/signup` com nome, e-mail novo e senha de 8 caracteres abre `/account` sem pedir confirmação.
- O mesmo e-mail de novo mostra a tradução de `email_taken` em `pt`, `en` e `es`, uma língua por tentativa, e não entra.
- Senha curta mostra `weak_password` e não chama um segundo passo.
- `/login` da secretaria mostra `patient_role_required` e não chega em `/account`.
- `/login` de `paciente@clinica-aurora.test` abre `/account`. O menu de perfil troca o tema para escuro e o idioma para `en`. Sair manda para `/login`, e `/account` volta para `/login`.
- `/login` com senha errada mostra `invalid_credentials` e a URL continua em `/login`.

Comando:

```bash
pnpm --dir patient check
```

## Commit

`Add patient signup and login without email confirmation`

## Pronto quando

O comando passa. O cadastro é página, nasce `patient` e não confirma e-mail. Funcionário não entra na área.
