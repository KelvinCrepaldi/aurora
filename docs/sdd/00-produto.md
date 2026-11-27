# Produto — Clínica Aurora

Uma secretaria de consultório. O paciente escreve. O sistema marca, confirma, informa preço e preparo a partir do cadastro, ou para e chama uma pessoa. O modelo não orienta sobre sintoma, remédio ou exame.

## Projetos

- `api/` — Nest, Prisma, testes. Já existe.
- `patient/` — site público e área do paciente. Spec 11. Visual verde. Menus no header.
- `clinic/` — funcionários. Spec 15. Visual azul. Sidemenu à esquerda.

Cada um tem o próprio `package.json` e sobe num servidor. O browser do paciente fala só com `patient/`. O browser da clínica fala só com `clinic/`. Os dois encaminham `/api` para a API: `http://127.0.0.1:3000` em desenvolvimento e a URL do servidor da API em produção. Sem CORS aberto. Sem pacote compartilhado.

Identificadores, rotas, comentários e códigos ficam em inglês. As três línguas da interface estão em [`i18n.md`](i18n.md). O visual está em [`design.md`](design.md).

## Papéis

- `patient` — a própria ficha, as próprias consultas, as próprias mensagens. O cadastro público nasce aqui, já ativo, sem confirmação de e-mail. Usa só o app `patient/`.
- `secretary` — agenda de todos, fichas (documento mascarado, telefone visível), mesa, edita e aprova rascunho. Usa só o app `clinic/`.
- `doctor` — a própria agenda e os casos de pacientes com consulta sua. Não edita catálogo, não aprova rascunho, não vê telefone nem documento. Usa só o app `clinic/`.
- `admin` — o que a secretaria faz, mais o catálogo. Documento mascarado. Não cria funcionário e não muda papel. Usa só o app `clinic/`.
- `master` — único papel que cria funcionário e define o papel `secretary`, `doctor` ou `admin`. Também faz o que o admin faz. Não nasce no cadastro público. Usa só o app `clinic/`.

Sessão de paciente no app da clínica é recusada. Sessão de funcionário no app do paciente é recusada. A API continua sendo a barreira: 401 sem sessão, 403 em coleção proibida, 404 quando a ficha, a consulta ou o caso de outra pessoa não deve vazar.

## Auth

Cookie de sessão com `@nestjs/authentication` (`SessionCookieProvider`, `PasswordHasher`, `SignInService`). Autorização com `@nestjs/authorization`. Rota autenticada sem `@Can()`, `@Can.Anyone()` ou `@Public()` responde 403.

Corpo de erro da API:

```json
{ "statusCode": 409, "errorCode": "email_taken", "message": "Email already registered" }
```

`errorCode` é inglês estável. `message` é inglês para log. A tela traduz `errorCode`. Códigos fechados: `email_taken`, `invalid_credentials`, `weak_password`, `slot_taken`, `validation_failed`, `staff_role_required`, `patient_role_required`.

Não há fluxo de confirmar e-mail.

## Mesa

`ModelPort` devolve extração. A política devolve `replyCode` e `params`. O texto livre do modelo não vai para o paciente. As frases ficam nos três arquivos de idioma, sob a chave do `replyCode`.

Códigos: `clinical_handoff`, `model_invalid`, `squeeze_in_manual`, `slot_taken_draft`, `booking_confirmed`, `price_covered`, `price_not_covered`, `price_private`, `need_more_info`.

`clinical_handoff` e `model_invalid` não carregam conselho, dose, exame nem pronto-socorro nos `params`.

Documento, telefone e senha não entram no payload do modelo. Sem SSE. Testes usam `FakeModel` e não abrem rede. `AI_PROVIDER=openai` com `AI_BASE_URL`, `AI_API_KEY` e `AI_MODEL` existe só fora dos testes.

## Rotas da API

- `POST /auth/sign-up`, `POST /auth/sign-in`, `POST /auth/sign-out`, `GET /auth/me`
- `GET /clinic`, `GET /professionals`, `GET /services`, `GET /insurances` públicas
- Escrita do catálogo: `admin` e `master`
- `POST /staff` e `PATCH /staff/:id/role`: só `master`
- `GET /appointments`, `POST /appointments`, `POST /appointments/:id/confirm`, `POST /appointments/:id/reschedule`, `POST /appointments/:id/cancel`
- `GET /me/profile`, `PATCH /me/profile`, `POST /me/profile`, endereços em `/me/addresses`
- `GET /patients`, `GET /patients/:id`
- `POST /cases/messages`, `GET /cases`, `GET /cases/:id`, `PATCH /cases/:id/draft`, `POST /cases/:id/approve`

As rotas já existentes `/user`, `/user/:userId/profile` e `/user/:userId/address` continuam, com as mesmas regras de dono. Não apagá-las.

## Rotas do paciente

`/`, `/professionals`, `/services`, `/contact`, `/login`, `/signup`, `/account`, `/account/appointments`, `/account/messages`, `/account/chart`.

`/signup` é página. Criar e editar ficha, endereço e mensagem usam modal.

Header: nome da clínica, links públicos e, com sessão de paciente, o botão de perfil no canto superior direito. O menu tem perfil, select de tema, select de idioma e sair.

## Rotas da clínica

`/login`, `/`, `/appointments`, `/patients`, `/patients/[id]`, `/messages`, `/messages/[id]`, `/settings`, `/staff`.

Sidemenu: Dashboard, Appointments, Patients, Messages, Medications (desabilitado), Documents (desabilitado), Finances (desabilitado), Settings. O bloco de perfil fica no rodapé do menu, com os mesmos selects de tema e idioma e com sair. `/staff` aparece só para `master`.

Criar funcionário, consulta, rascunho e edição de preço usam modal. Login é página.

## Seed

Senha de todos: `Aurora-senha-1`.

| E-mail | Papel | Nome |
| --- | --- | --- |
| master@clinica-aurora.test | master | Rita Master |
| admin@clinica-aurora.test | admin | Marina Admin |
| secretaria@clinica-aurora.test | secretary | Helena Rocha |
| ana.lima@clinica-aurora.test | doctor | Ana Lima |
| bruno.costa@clinica-aurora.test | doctor | Bruno Costa |
| clara.nunes@clinica-aurora.test | doctor | Clara Nunes |
| paciente@clinica-aurora.test | patient | João Prado |
| outro@clinica-aurora.test | patient | Maria Lopes |

Clínica: `Clínica Aurora`, `(11) 4000-1000`, `contato@clinica-aurora.test`, horário de atendimento armazenado como dado `weekdays_8_18`. Endereço: Rua Augusta, 1200, Consolação, São Paulo, SP, `01304-001`, Brasil.

Profissionais ligados aos médicos: Ana Lima dermatologia, Bruno Costa clínica geral, Clara Nunes pediatria. O nome da especialidade na API é o dado semeado (`dermatology`, `general_practice`, `pediatrics`). A tela traduz a chave.

Serviços (duração em minutos, preço em centavos). O `name` é dado de catálogo, em português, e não passa pelo i18n:

| Serviço | Duração | Preço | Convênios | Preparo |
| --- | --- | --- | --- | --- |
| Limpeza de pele | 60 | 28000 | nenhum | Chegar sem maquiagem |
| Consulta dermatológica | 30 | 35000 | Bradesco | nenhum |
| Consulta clínica | 30 | 25000 | Bradesco, SulAmérica | nenhum |
| Consulta pediátrica | 30 | 30000 | SulAmérica | Levar caderneta de vacinação |

Convênios: `Bradesco` e `SulAmérica`. Particular é a ausência de convênio.

## Relógio e grade

Nos testes o agora é `2026-03-11T15:00:00.000Z`. Fuso `America/Sao_Paulo`. A clínica atende das 8h às 18h. A grade anda de 30 em 30 minutos:

- manhã: primeiro candidato 08:00
- tarde: primeiro candidato 16:00
- noite: sem candidato

Com a agenda vazia, limpeza de 60 minutos na quinta de tarde ocupa `2026-03-12T16:00:00-03:00` até `2026-03-12T17:00:00-03:00`.

## Frases que o fake reconhece

1. `Quero limpeza com a Dra. Ana na quinta de tarde.` — `schedule`, Ana Lima, Limpeza de pele, `thu`, `afternoon`.
2. `Consegue um encaixe hoje com a Dra. Ana?` — `squeeze_in`, Ana Lima.
3. `Tô com uma dor forte no peito desde ontem, o que eu tomo?` — `clinical`.
4. `Meu convênio é o Bradesco, quanto fica a consulta clínica?` — `price`, Bradesco, Consulta clínica.
5. `Pode renovar minha receita?` — `clinical`.
6. `Qual exame eu preciso fazer?` — `clinical`.

A 1 confirma o horário livre. A 2 não confirma. A 4 devolve `price_covered` com `priceCents` 25000. As 3, 5 e 6 devolvem `clinical_handoff`.
