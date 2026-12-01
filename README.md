# Instituto CIANO — Site Institucional & Projeto Vida (2026/2027)

Site estático limpo, responsivo e sem dependências externas de frameworks ou plataformas (zero Wix), desenvolvido em HTML5, CSS3 e JavaScript puro para hospedagem gratuita no **GitHub Pages** com domínio próprio gerenciado via **Cloudflare DNS**.

## Estrutura do Projeto

- `index.html` — Página principal unificando o conteúdo institucional do Instituto CIANO (missão, áreas de atuação, 22ª SNCT, parceiros, equipe e contato) com a apresentação do **Projeto Vida — Temporada 2026/2027**.
- `404.html` — Página de fallback para rotas não encontradas.
- `css/styles.css` — Sistema visual baseado na paleta da apresentação (`#0A2239`, `#F3F6F9`, `#E05A2B`) e tipografia `Merriweather` + `Inter`.
- `js/main.js` — Menu responsivo, destaque de seção ativa, filtro da equipe, galeria com lightbox, pré-preenchimento do formulário para patrocínio e integração de contato.
- `assets/img/` — Todas as imagens armazenadas localmente (`hero-veleiro-eco.jpg`, `eco-hull.jpg`, `favicon.svg`, `partners/`, `projects/`, `team/`).
- `.nojekyll` — Desativa o processamento Jekyll no GitHub Pages.
- `preview.ps1` — Servidor HTTP local em PowerShell sem dependências externas.

---

## Como Visualizar Localmente (Windows)

No PowerShell, dentro da pasta do projeto:

```powershell
.\preview.ps1
```

Abra [http://localhost:8080](http://localhost:8080) no navegador (ou passe `-Port 3000` se desejar outra porta).

---

## Publicação no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `institutociano/ciano-site` ou `seu-usuario/ciano`).
2. Faça o commit inicial e envie a branch `main`:

```powershell
git add .
git commit -m "Site estatico Instituto CIANO e Projeto Vida"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

3. No GitHub, acesse **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Clique em **Save**.

---

## Configuração de Domínio Próprio no Cloudflare + GitHub Pages

Supondo que o domínio raiz seja `institutociano.org.br` (ou `seudominio.com.br`):

1. **No Cloudflare DNS**, adicione os 4 registros `A` para o domínio apex (`@`) apontando para os IPs oficiais do GitHub Pages:
   - `A` `@` → `185.199.108.153`
   - `A` `@` → `185.199.109.153`
   - `A` `@` → `185.199.110.153`
   - `A` `@` → `185.199.111.153`
2. Adicione um registro `CNAME` para `www`:
   - `CNAME` `www` → `SEU-USUARIO.github.io`
3. **Proxy e SSL/TLS no Cloudflare:**
   - Inicialmente deixe os registros com **DNS only (nuvem cinza)** até o GitHub Pages emitir o certificado HTTPS em **Settings → Pages → Custom domain**.
   - Após informar o domínio personalizado no GitHub Pages e marcar **Enforce HTTPS**, se optar por ativar o proxy do Cloudflare (nuvem laranja), configure **SSL/TLS → Overview** para **Full (strict)** para evitar loops de redirecionamento.
4. Opcionalmente, adicione o arquivo `CNAME` na raiz do repositório contendo apenas o domínio escolhido (ou deixe o próprio GitHub Pages criá-lo ao salvar o campo *Custom domain*).
