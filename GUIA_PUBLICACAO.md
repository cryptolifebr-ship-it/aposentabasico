# 🚀 Guia Rápido de Publicação - AposentaCrypto

## ✅ Checklist Antes de Publicar

### 1. Conteúdo Visual (URGENTE)
- [ ] **Vídeo de apresentação** - Substituir placeholder
- [ ] **Fotos dos instrutores** (Dalmo, Leandro, Nunez)
- [ ] **Logo CryptoLife** em alta resolução
- [ ] **Depoimentos de alunos** (se disponível)

### 2. Textos e Links
- [ ] Verificar **todos os links de pagamento** funcionam
- [ ] Revisar **ortografia e gramática**
- [ ] Confirmar **preços corretos** (R$976 / 12x R$97,60)
- [ ] Atualizar **links de redes sociais** no footer

### 3. Configuração Técnica
- [ ] Instalar **certificado SSL** (HTTPS)
- [ ] Configurar **Google Analytics**
- [ ] Adicionar **Pixel do Facebook** (se usar ads)
- [ ] Testar em **diferentes navegadores**
- [ ] Testar em **diferentes dispositivos**

### 4. SEO e Performance
- [ ] Criar **sitemap.xml**
- [ ] Criar **robots.txt**
- [ ] Adicionar **favicon**
- [ ] Otimizar **imagens** (compressão)
- [ ] Testar **velocidade** (PageSpeed Insights)

---

## 📤 Como Publicar no Hostgator

### Passo 1: Acessar cPanel
1. Entre em: `https://cpanel.hostgator.com`
2. Login com suas credenciais do Hostgator
3. Localize "Gerenciador de Arquivos"

### Passo 2: Preparar Pasta
1. Navegue até `public_html/`
2. Se for subdomínio: `public_html/curso/` ou similar
3. **Limpe a pasta** (delete index padrão do Hostgator)

### Passo 3: Upload dos Arquivos
1. Clique em "Upload"
2. Selecione todos os arquivos do projeto:
   ```
   ✓ index.html
   ✓ pasta css/ (com styles.css)
   ✓ pasta js/ (com script.js)
   ✓ README.md (opcional)
   ```
3. Aguarde 100% do upload

### Passo 4: Verificar Permissões
1. Selecione `index.html`
2. Clique em "Permissões" ou "Change Permissions"
3. Configure para: **644** (rw-r--r--)
4. Faça o mesmo para arquivos CSS e JS

### Passo 5: Testar
1. Acesse: `https://cryptolifebr.com`
2. Teste **todos os botões de CTA**
3. Teste no **mobile** (Chrome DevTools)
4. Verifique se **não há erros** no console (F12)

---

## 🎥 Como Adicionar o Vídeo Real

### Opção 1: YouTube (Recomendado)

1. **Upload do vídeo no YouTube**:
   - Vá para: [YouTube Studio](https://studio.youtube.com)
   - Upload do vídeo
   - Configure como "Não listado" (se preferir)
   - Copie o **ID do vídeo** (ex: `dQw4w9WgXcQ`)

2. **Substituir no código**:
   ```html
   <!-- Encontre a linha ~82 em index.html -->
   <div class="video-container">
       <iframe 
           width="100%" 
           height="450" 
           src="https://www.youtube.com/embed/SEU_VIDEO_ID_AQUI?rel=0" 
           title="Apresentação AposentaCrypto"
           frameborder="0" 
           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
           allowfullscreen>
       </iframe>
   </div>
   ```

3. **Parâmetros úteis**:
   - `?autoplay=1` - Inicia automaticamente
   - `?rel=0` - Não mostra vídeos relacionados
   - `?controls=1` - Mostra controles
   - `?start=10` - Começa aos 10 segundos

### Opção 2: Vimeo

```html
<iframe 
    src="https://player.vimeo.com/video/SEU_VIDEO_ID" 
    width="100%" 
    height="450" 
    frameborder="0" 
    allow="autoplay; fullscreen; picture-in-picture" 
    allowfullscreen>
</iframe>
```

### Opção 3: Upload Direto (NÃO Recomendado)

⚠️ **Cuidado**: Vídeos pesados podem travar o site

```html
<video controls width="100%" poster="thumbnail.jpg">
    <source src="video/apresentacao.mp4" type="video/mp4">
    Seu navegador não suporta vídeo.
</video>
```

---

## 📸 Como Adicionar Fotos dos Instrutores

### Passo 1: Preparar Imagens

**Especificações ideais**:
- Formato: **JPEG** ou **WebP**
- Tamanho: **500x500px** (quadrado)
- Resolução: **72 DPI**
- Peso máximo: **100KB** por foto
- Fundo: Preferencialmente **neutro** ou **escuro**

**Ferramentas para edição**:
- [TinyPNG](https://tinypng.com) - Compressão
- [Squoosh](https://squoosh.app) - Compressão e conversão
- [Remove.bg](https://remove.bg) - Remover fundo

### Passo 2: Upload no Hostgator

1. Crie pasta `images/` dentro de `public_html/`
2. Upload das fotos:
   ```
   images/dalmo.jpg
   images/leandro.jpg
   images/nunez.jpg
   ```

### Passo 3: Atualizar HTML

Encontre as linhas ~597, ~625, ~653 em `index.html`:

```html
<!-- ANTES (placeholder) -->
<div class="avatar-placeholder">
    <i class="fas fa-user"></i>
</div>

<!-- DEPOIS (com foto real) -->
<div class="instrutor-avatar">
    <img src="images/dalmo.jpg" alt="Dalmo - Instrutor CryptoLife" class="instrutor-foto">
</div>
```

### Passo 4: Adicionar CSS para Fotos

Adicione no final de `css/styles.css`:

```css
.instrutor-foto {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--orange-bitcoin);
}
```

---

## 📊 Google Analytics - Configuração

### Passo 1: Criar Conta

1. Acesse: [analytics.google.com](https://analytics.google.com)
2. Crie uma conta Google Analytics
3. Adicione propriedade: **cryptolifebr.com**
4. Copie o **ID de acompanhamento** (ex: G-XXXXXXXXXX)

### Passo 2: Instalar no Site

Adicione **ANTES** do `</head>` em `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Passo 3: Eventos Personalizados (Já configurado!)

O código já rastreia:
- ✅ Cliques nos botões de CTA
- ✅ Tempo de permanência
- ✅ Scroll depth

---

## 🔒 Certificado SSL (HTTPS)

### Hostgator - SSL Grátis

1. **Acesse cPanel**
2. Procure por: **"SSL/TLS Status"** ou **"Let's Encrypt SSL"**
3. Selecione seu domínio: `cryptolifebr.com`
4. Clique em: **"Run AutoSSL"**
5. Aguarde 5-10 minutos
6. Verifique: `https://cryptolifebr.com` ✅

### Forçar HTTPS (Redirecionamento)

Crie/edite `.htaccess` na raiz:

```apache
# Forçar HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## 🧪 Testar Antes de Divulgar

### Checklist de Testes

#### Desktop
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

#### Mobile
- [ ] Chrome Mobile
- [ ] Safari iOS
- [ ] Samsung Internet

#### Funcionalidades
- [ ] Todos os links funcionam
- [ ] CTAs levam para Vindi
- [ ] FAQ abre e fecha
- [ ] Scroll suave funciona
- [ ] Vídeo carrega
- [ ] Fotos aparecem
- [ ] Sem erros no console (F12)

#### Performance
- [ ] Carrega em menos de 3 segundos
- [ ] Não trava no mobile
- [ ] Imagens não deformam

### Ferramentas de Teste

1. **Google PageSpeed Insights**
   - URL: [pagespeed.web.dev](https://pagespeed.web.dev)
   - Meta: Score > 90

2. **GTmetrix**
   - URL: [gtmetrix.com](https://gtmetrix.com)
   - Meta: Grade A

3. **Mobile-Friendly Test**
   - URL: [search.google.com/test/mobile-friendly](https://search.google.com/test/mobile-friendly)

---

## 🎯 Após Publicação

### Semana 1
- [ ] Monitorar Analytics diariamente
- [ ] Testar links de pagamento regularmente
- [ ] Responder dúvidas rapidamente
- [ ] Coletar feedback dos primeiros visitantes

### Semana 2
- [ ] Analisar heatmaps (Hotjar)
- [ ] Identificar pontos de saída
- [ ] Fazer ajustes baseados em dados
- [ ] Começar testes A/B

### Mês 1
- [ ] Relatório completo de conversão
- [ ] Otimizações baseadas em dados
- [ ] Adicionar depoimentos reais
- [ ] Expandir FAQ com dúvidas reais

---

## 🆘 Problemas Comuns e Soluções

### ❌ Página não carrega

**Solução**:
1. Verificar se `index.html` está na pasta correta
2. Limpar cache do navegador (Ctrl+Shift+Del)
3. Verificar permissões (644)
4. Checar se SSL está ativo

### ❌ CSS não funciona

**Solução**:
1. Verificar se pasta `css/` foi enviada
2. Checar caminho no HTML: `<link rel="stylesheet" href="css/styles.css">`
3. Limpar cache
4. Verificar Console (F12) por erros

### ❌ Botões de CTA não funcionam

**Solução**:
1. Verificar se links da Vindi estão corretos
2. Testar em modo anônimo
3. Checar se há JavaScript bloqueando
4. Verificar Console por erros

### ❌ Site lento

**Solução**:
1. Comprimir imagens ([TinyPNG](https://tinypng.com))
2. Habilitar cache no Hostgator
3. Usar CDN (Cloudflare grátis)
4. Minificar CSS/JS

---

## 📞 Suporte Técnico

### Hostgator
- **Chat**: [hostgator.com.br/suporte](https://hostgator.com.br/suporte)
- **Telefone**: 0800 878 3467
- **E-mail**: suporte@hostgator.com.br

### Vindi
- **Suporte**: [vindi.com.br/ajuda](https://vindi.com.br/ajuda)
- **Documentação**: [docs.vindi.com.br](https://docs.vindi.com.br)

---

## ✅ Lista Final Antes de Divulgar

- [ ] ✅ Site publicado e funcionando
- [ ] ✅ HTTPS ativo
- [ ] ✅ Google Analytics configurado
- [ ] ✅ Vídeo adicionado
- [ ] ✅ Fotos dos instrutores
- [ ] ✅ Links de pagamento testados
- [ ] ✅ Testado em mobile
- [ ] ✅ Sem erros no console
- [ ] ✅ SEO otimizado
- [ ] ✅ Performance > 90
- [ ] 🚀 **PRONTO PARA DIVULGAR!**

---

**Boa sorte com o lançamento do AposentaCrypto! 🚀₿**

> "A liberdade é individual, mas transforma o coletivo."