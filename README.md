# Clínica Aurora

Monorepo da secretaria da clínica. A raiz é o repositório git. Cada aplicação instala, testa e sobe sozinha, num servidor próprio. Elas conversam por HTTP.

| Diretório | O que é |
| --- | --- |
| [`api/`](api/) | API NestJS. `pnpm install` e `pnpm test` dentro desta pasta. |
| [`patient/`](patient/) | Site e área do paciente. Ainda não existe; a spec 11 cria. |
| [`clinic/`](clinic/) | App dos funcionários. Ainda não existe; a spec 15 cria. |
| [`docs/sdd/`](docs/sdd/README.md) | Passos de implementação. A IA lê o contrato aqui. |

Não há `package.json` na raiz e não há workspace do pnpm. `.cursor/` fica na raiz e não entra no deploy.
