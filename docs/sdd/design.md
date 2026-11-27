# Design

Os dois apps seguem este arquivo. As cores mudam. O comportamento não.

## Tokens

Cada app define tema claro e escuro com as mesmas variáveis. Texto usa `--foreground` ou `--primary-foreground`. Fundo usa `--background`, `--card` ou `--primary`. Nenhuma tela coloca a mesma cor em texto e fundo. Vale para claro, escuro, botão, menu, modal e linha de tabela.

Paciente, primário verde de clínica:

- `--primary`: `#0E7C66`
- `--primary-foreground`: `#FFFFFF`
- claro: `--background` `#F4F7F6`, `--foreground` `#1A1A1A`, `--card` `#FFFFFF`, `--muted` `#E6EEEC`
- escuro: `--background` `#101614`, `--foreground` `#F4F7F6`, `--card` `#1A2420`, `--muted` `#24302C`

Clínica, primário azul de clínica:

- `--primary`: `#1A6AA8`
- `--primary-foreground`: `#FFFFFF`
- claro: `--background` `#F4F7FA`, `--foreground` `#1A1A1A`, `--card` `#FFFFFF`, `--muted` `#E6EEF4`
- escuro: `--background` `#101418`, `--foreground` `#F4F7FA`, `--card` `#1A222A`, `--muted` `#24303A`

Cinza de apoio: `#6B7280` no claro e `#A1A1AA` no escuro, só para texto secundário sobre o fundo da página ou do cartão. Preto puro `#000000` não é cor de texto no tema escuro. Branco puro não é cor de texto no tema claro, exceto em cima do primário.

Item ativo do menu: fundo primário e texto `--primary-foreground`. Item desabilitado: `aria-disabled="true"`, sem navegação, cor muted.

## Layout

Paciente: header no topo com a marca, os links e, à direita, o botão de perfil quando houver sessão. Abaixo de 768px o header vira um botão que abre os links. O perfil continua acessível.

Clínica: sidemenu fixo à esquerda, conteúdo à direita. Abaixo de 768px o menu sai da coluna e abre num sheet pelo botão `Open menu`. O bloco de perfil fica no fim do menu, não no topo da página.

Os dois blocos de perfil oferecem: link para o perfil ou configurações, select de tema (`light`, `dark`, `system`) e select de idioma (`pt`, `en`, `es`), depois sair. Várias opções usam `Select` do shadcn, não uma lista de botões soltos.

## Modal

Criar e editar usam `Dialog` do shadcn. O overlay é escuro transparente (`bg-black/50`) com `backdrop-blur-sm`. O cartão do modal usa `--card` e `--foreground`. Fechar no overlay e em Escape.

Não usam modal: `/signup` no paciente e `/login` nos dois apps.

## Tabela

Um componente `DataTable` por app, em cima de `Table` do shadcn. As telas não montam `<table>` próprio.

Filtros no mesmo componente:

- texto, aplicado no cliente sobre as colunas declaradas
- data, com preset `day`, `week`, `month`, `year` a partir do `Clock` ou de `CLOCK_NOW`
- intervalo `from` / `to`

Preset e intervalo usam `Select` e dois campos de data. A página passa as linhas e diz qual coluna é a data. Agenda, mensagens e listas de pacientes usam esse componente.

## Formulário

`react-hook-form` e `zod`. O schema impede o envio. O erro do campo aparece debaixo do campo, traduzido. Erro da API usa `errorCode` e o mapa em [`i18n.md`](i18n.md). Falha de rede usa a chave `errors.network`. Nenhum toast mostra stack, `errorCode` cru ou HTML da API.

## Contraste que o teste olha

No tema claro e no escuro, a cor computada do texto de um botão primário é diferente da cor computada do fundo desse botão. O mesmo para o título da página contra o fundo da página.
