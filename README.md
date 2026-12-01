# Instituto CIANO (`ciano.org.br`)

Site estático limpo, responsivo e sem dependências externas de frameworks ou plataformas (zero Wix), contendo exclusivamente o conteúdo institucional de **ciano.org.br** com o sistema visual, paleta (`#0A2239`, `#F3F6F9`, `#E05A2B`) e tipografia (`Merriweather` + `Inter`) baseados na identidade da apresentação do instituto.

## Estrutura do Projeto

- `index.html` — Página principal com Início, O Instituto (pilares, missão e valores), Áreas de Atuação, Projetos (Projeto Vida e 22ª SNCT), Parceiros, Nossa Equipe (17 membros com filtro) e Contato.
- `404.html` — Página de fallback para rotas não encontradas.
- `css/styles.css` — Sistema visual completo e responsivo.
- `js/main.js` — Menu responsivo, destaque de seção ativa, filtro da equipe, galeria com lightbox e formulário de contato estático.
- `assets/img/` — Todas as imagens armazenadas localmente (`hero-mar.png`, `favicon.svg`, `partners/`, `projects/`, `team/`).
- `.nojekyll` — Desativa o processamento Jekyll no GitHub Pages.
- `preview.ps1` — Servidor HTTP local em PowerShell sem dependências externas.

## Como Visualizar Localmente (Windows)

```powershell
.\preview.ps1
```

Abra [http://localhost:8080](http://localhost:8080) no navegador.

## Publicação no GitHub Pages + Cloudflare DNS

1. No GitHub (`rturket/ciano.org.br`), acesse **Settings → Pages**:
   - **Source:** `Deploy from a branch` → `main` / `/ (root)` → **Save**.
   - **Custom domain:** `ciano.org.br` → **Save** e ative **Enforce HTTPS**.
2. No **Cloudflare DNS** (em **DNS only / nuvem cinza** até emissão do certificado):
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `rturket.github.io`
   - Caso ative o proxy (nuvem laranja) depois, mantenha **SSL/TLS → Full (strict)**.
