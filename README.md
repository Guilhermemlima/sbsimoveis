# SBS Imóveis

Site e sistema de gestão da SBS Imóveis (Guarapuava, PR). Reúne o site público
de divulgação dos imóveis e um ERP interno para corretagem, locação, financeiro
e CRM.

No ar em [sbsimobiliaria.com.br](https://www.sbsimobiliaria.com.br), hospedado na
Vercel. A branch `main` vai para produção a cada push.

---

## Antes de escrever código

**Leia o `AGENTS.md` na raiz.** O projeto roda uma versão canary do Next.js 16,
que tem mudanças em relação ao que está na maior parte da documentação e dos
tutoriais na internet. A documentação que vale é a que veio instalada junto:

```
node_modules/next/dist/docs/
```

Consulte ela antes de usar uma API do Next que você não conhece bem.

---

## Stack

| Peça | O que é usado |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v4 — tema em CSS, no `src/app/globals.css`, sem `tailwind.config` |
| Banco e arquivos | Supabase (PostgreSQL + Storage) |
| Autenticação | Própria — cookie assinado com HMAC, sem biblioteca externa |
| Senhas | bcryptjs |
| Gráficos | Recharts |
| E-mail | Resend |
| Assinatura de contrato | Autentique |
| Ícones | lucide-react |

---

## Como rodar na sua máquina

### 1. Clonar e instalar

```bash
git clone https://github.com/Guilhermemlima/sbsimoveis.git
cd sbsimoveis
npm install
```

### 2. Configurar as variáveis de ambiente

```bash
cp .env.local.example .env.local
```

Abra o `.env.local` e preencha. O arquivo de exemplo explica cada variável.

O `.env.local` **nunca** vai para o Git. As chaves reais devem ser passadas por
um canal seguro — gerenciador de senhas ou pessoalmente. Duas delas merecem
atenção redobrada:

- `SUPABASE_SERVICE_ROLE_KEY` ignora todas as regras de acesso do banco.
- `SESSION_SECRET` assina o cookie de login; quem tem a chave consegue forjar
  uma sessão de administrador.

> Para desenvolver sem risco aos dados reais dos clientes, crie um projeto
> separado no Supabase, rode o `scripts/schema.sql` nele e use as chaves desse
> projeto de teste.

### 3. Preparar o banco

No SQL Editor do Supabase, execute `scripts/schema.sql`. Depois rode as
migrações da pasta `scripts/` na ordem em que foram criadas (os arquivos
`add_*.sql`) — elas acrescentam os módulos que vieram depois do schema inicial:
locação, CRM, jurídico, vistorias, manutenção e os demais.

No Storage, crie um bucket **público** chamado `property-images`.

### 4. Rodar

```bash
npm run dev
```

Abre em http://localhost:3000.

### Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm start       # roda o build
npm run lint    # ESLint
npx tsc --noEmit  # checagem de tipos
```

> Se o `npm run build` acusar erros estranhos em `.next/dev/types/validator.ts`,
> é o `next dev` e o `next build` disputando a mesma pasta `.next`. Pare o
> servidor de desenvolvimento, apague a `.next` e rode de novo.

---

## Estrutura

```
src/
├── app/                 # rotas (App Router)
│   ├── (público)        # /, /imoveis, /alugar, /sobre, /contato, /privacidade
│   ├── login/
│   ├── admin/           # o sistema: CRM, imóveis, locação, financeiro, equipe
│   ├── realtor/         # área do corretor
│   ├── client/          # área do cliente
│   ├── tenant/          # área do inquilino
│   ├── staff/           # financeiro, vistoriador, manutenção, jurídico
│   └── api/             # rotas de API, espelhando as áreas acima
├── components/
│   ├── public/          # cartão de imóvel, galeria, carrossel
│   ├── common/          # cabeçalho, rodapé, utilitários de tela
│   ├── system/          # casca do sistema: menu lateral e navegação
│   ├── admin/
│   └── realtor/
├── lib/
│   ├── auth/            # sessão, token, permissões
│   ├── supabase.ts      # clientes do Supabase
│   └── ...              # CRM, cobranças, e-mail, exportação, formatação
├── types/index.ts       # tipos compartilhados
└── proxy.ts             # middleware (no Next 16 o arquivo chama-se proxy)

scripts/                 # SQL: schema inicial e migrações
```

---

## Autenticação e permissões

Não usa NextAuth nem Supabase Auth. É implementação própria, pequena e direta:

- O login confere a senha com bcrypt contra a tabela `users`.
- Cria um cookie `sbs_session` com o id do usuário e uma assinatura HMAC-SHA256
  feita com o `SESSION_SECRET` (`src/lib/auth/token.ts`).
- O `src/proxy.ts` barra quem não tem cookie válido nas áreas protegidas e
  manda para `/login`.
- `getCurrentUser()` (`src/lib/auth/session.ts`) é o que as páginas de servidor
  usam para saber quem está logado, o papel e as permissões.

Papéis: `admin`, `realtor`, `finance`, `inspector`, `maintenance_staff`,
`legal`, `client`, `tenant`, `visitor`. Corretores têm permissões granulares na tabela
`realtor_permissions`, que o menu lateral consulta em
`src/components/system/nav-config.ts`.

---

## Fotos dos imóveis

Ficam no bucket público `property-images` do Supabase.

A otimização de imagem da Vercel está **desligada** (`unoptimized: true` no
`next.config.ts`): a cota do plano estourou e derrubou as fotos do site. Em
compensação, as fotos são reduzidas no navegador antes do upload —
`src/lib/image-compress.ts` limita o lado maior a 1920px e reencoda em JPEG.
Na prática uma foto de 3 MB sobe com cerca de 350 KB.

Se um dia a otimização for religada, confira a cota antes.

---

## Deploy

Push na `main` publica automaticamente na Vercel. As variáveis de ambiente são
configuradas no painel do projeto lá, não neste repositório.

---

## Pontas soltas conhecidas

- O `package.json` traz dependências que não são usadas em lugar nenhum:
  `zustand`, `react-hook-form`, `@hookform/resolvers`, `zod`, `date-fns`,
  `clsx`, `tailwind-merge`, `react-hot-toast` e `sharp`. Sobraram de versões
  anteriores e podem ser removidas.
- O `matcher` do `src/proxy.ts` não inclui `/tenant`, embora o prefixo esteja
  na lista de rotas protegidas. A página carrega, mas sem dados, porque a API
  faz a verificação por conta própria.
- O coração de favoritar imóvel, nas listagens, ainda não salva nada.
- O site não tem banner de cookies. Hoje só usa cookie de sessão, que é
  dispensado de consentimento; se o Pixel da Meta for instalado, o banner
  passa a ser necessário.
