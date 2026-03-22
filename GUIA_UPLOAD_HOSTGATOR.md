# 📤 Guia de Upload - Hostgator

## ✅ Arquivos Para Upload

### Estrutura Completa:

```
Fazer upload de TODOS os arquivos e pastas:

📁 aposentacrypto-landing/
│
├── 📄 index.html                    ← PRINCIPAL
│
├── 📁 css/
│   ├── styles.css
│   └── styles-adicional.css
│
├── 📁 js/
│   └── script.js
│
├── 📁 video/
│   └── apresentacao.mp4             ← 11.9 MB
│
└── 📁 images/
    ├── dalmo.jpg
    ├── leandro.jpg
    └── background-instrutores.jpg
```

---

## 🚀 Passo a Passo no Hostgator

### 1. Acesse o cPanel
- URL: `https://cpanel.hostgator.com`
- Entre com suas credenciais

### 2. Localize "Gerenciador de Arquivos"
- Clique em "Gerenciador de Arquivos" (File Manager)

### 3. Navegue até a Pasta Correta
- Vá para: `public_html/` 
- OU se for subdomínio/subpasta: `public_html/curso/`

### 4. Limpe a Pasta (IMPORTANTE)
- Delete o arquivo `index.html` padrão do Hostgator
- Delete qualquer outro arquivo na pasta

### 5. Faça Upload dos Arquivos

#### Opção A: Upload Direto (Arquivos Pequenos)
1. Clique em "Upload" no topo
2. Arraste ou selecione:
   - `index.html`
3. Aguarde 100%

#### Opção B: Upload via ZIP (RECOMENDADO)
1. Comprima todos os arquivos em um ZIP
2. Upload do arquivo ZIP
3. Extraia o ZIP dentro do cPanel
4. Delete o arquivo ZIP após extrair

### 6. Upload das Pastas

**IMPORTANTE**: Mantenha a estrutura de pastas!

1. **Criar pasta `css/`**:
   - Clique em "+ Pasta"
   - Nome: `css`
   - Upload de `styles.css` e `styles-adicional.css` dentro desta pasta

2. **Criar pasta `js/`**:
   - Clique em "+ Pasta"
   - Nome: `js`
   - Upload de `script.js` dentro desta pasta

3. **Criar pasta `video/`**:
   - Clique em "+ Pasta"
   - Nome: `video`
   - Upload de `apresentacao.mp4` dentro desta pasta
   - ⚠️ **Atenção**: O vídeo tem 11.9 MB, pode demorar alguns minutos

4. **Criar pasta `images/`**:
   - Clique em "+ Pasta"
   - Nome: `images`
   - Upload das 3 imagens:
     - `dalmo.jpg`
     - `leandro.jpg`
     - `background-instrutores.jpg`

### 7. Verificar Permissões
1. Selecione `index.html`
2. Clique em "Permissões" (Change Permissions)
3. Configure para: **644**
4. Faça o mesmo para CSS e JS

---

## 🔒 Configurar SSL (HTTPS)

### No cPanel:
1. Procure por: **"SSL/TLS Status"**
2. Selecione: `cryptolifebr.com`
3. Clique em: **"Run AutoSSL"**
4. Aguarde 5-10 minutos
5. Teste: `https://cryptolifebr.com` ✅

---

## ✅ Checklist Final

Após o upload, verifique:

- [ ] Site carrega: `https://cryptolifebr.com`
- [ ] **Vídeo aparece e funciona** (apertar play)
- [ ] Overlay do vídeo com texto correto
- [ ] Fotos de Dalmo e Leandro aparecem
- [ ] Background discreto está visível
- [ ] Links de pagamento funcionam (testar cliques)
- [ ] Links de redes sociais funcionam
- [ ] FAQ abre e fecha
- [ ] Scroll suave funciona
- [ ] **Mobile funciona** (teste no celular)
- [ ] Sem erros no console (F12)

---

## 🎥 Testando o Vídeo

1. Acesse a página
2. O vídeo deve aparecer com texto: 
   > "Assista aqui para você saber se tem permissão para assistir ao curso"
3. Clique no ícone PLAY
4. O vídeo deve iniciar normalmente
5. Se pausar, o overlay volta

**Se o vídeo não carregar**:
- Verifique se o arquivo está em: `video/apresentacao.mp4`
- Verifique permissões (644)
- Teste o link direto: `https://cryptolifebr.com/video/apresentacao.mp4`

---

## 📱 Testando no Mobile

**Abra no celular**:
- Chrome Mobile
- Safari iOS

**Verifique**:
- Layout responsivo
- Vídeo funciona
- Botões clicáveis
- Scroll suave

---

## 🔗 Links Para Testar

Após publicar, teste TODOS estes links:

### Redes Sociais:
- Instagram: https://www.instagram.com/cryptolife.br
- YouTube: https://www.youtube.com/@cryptolifebr
- X (Twitter): https://x.com/cryptolife_br
- Spotify: https://open.spotify.com/show/5VmgadTZAqq05FVCu4mcDP
- WhatsApp Comunidade: https://chat.whatsapp.com/Cpngqi77xfmJIUyg3YGQHK
- Substack: https://cryptolifebr.substack.com/
- Contato WhatsApp: https://wa.me/5521971264667

### Pagamento:
- À vista: https://pagar.vindi.com.br/b49a639d8b8f0c387f68c32e81e775a417eb34bd
- Parcelado: https://pagar.vindi.com.br/c4f3d1117936a6b9d84ba08afe2a28b205d6b56c

---

## ⚠️ Problemas Comuns

### Vídeo não carrega
**Solução**:
1. Verifique caminho: `video/apresentacao.mp4`
2. Verifique tamanho (deve ser ~12MB)
3. Teste link direto no navegador
4. Limpe cache (Ctrl+Shift+Del)

### CSS não funciona
**Solução**:
1. Verifique se pastas `css/` existe
2. Verifique se ambos arquivos estão lá
3. Limpe cache do navegador

### Imagens não aparecem
**Solução**:
1. Verifique pasta `images/` existe
2. Verifique nomes dos arquivos (exatos!)
3. Permissões 644

### Background muito claro/escuro
**Solução**:
- O background já está configurado com opacidade 92%
- Se quiser ajustar, edite `css/styles.css`:
  ```css
  body::before {
      background: rgba(0, 0, 0, 0.92); /* Ajuste o 0.92 */
  }
  ```
  - 0.95 = mais escuro
  - 0.85 = mais claro

---

## 📊 Performance

Depois de publicar, teste a velocidade:

**Google PageSpeed Insights**:
- URL: https://pagespeed.web.dev
- Cole: https://cryptolifebr.com
- Meta: Score > 80

**GTmetrix**:
- URL: https://gtmetrix.com
- Teste de performance

---

## 🆘 Suporte Hostgator

Se precisar de ajuda técnica:

- **Chat**: hostgator.com.br/suporte
- **Telefone**: 0800 878 3467
- **Email**: suporte@hostgator.com.br

---

## ✅ Lista Final Antes de Divulgar

- [ ] ✅ Site publicado e acessível
- [ ] ✅ HTTPS funcionando
- [ ] ✅ Vídeo funcionando
- [ ] ✅ Fotos dos instrutores corretas
- [ ] ✅ Background discreto
- [ ] ✅ Todos os links testados
- [ ] ✅ FAQ funcionando
- [ ] ✅ Mobile testado
- [ ] ✅ Sem erros no console
- [ ] 🚀 **PRONTO PARA DIVULGAR!**

---

**Boa sorte com o lançamento! 🚀₿**

Se tiver dúvidas, consulte o README.md para detalhes técnicos.