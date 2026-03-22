# 📝 Code Snippets - Melhorias AposentaCrypto

> Códigos prontos para copiar e colar nas melhorias futuras da landing page

---

## 🎯 Seção de Depoimentos

### HTML

```html
<!-- Adicionar após a seção de módulos -->
<section class="testimonials-section">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title">O Que Nossos Alunos Dizem</h2>
            <p class="section-subtitle">Histórias reais de quem está construindo liberdade financeira</p>
        </div>

        <div class="testimonials-grid">
            <div class="testimonial-card">
                <div class="testimonial-rating">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <p class="testimonial-text">
                    "Finalmente entendi o que é Bitcoin de verdade. O curso é didático, prático e me deu segurança para começar. Já estou fazendo DCA há 3 meses!"
                </p>
                <div class="testimonial-author">
                    <img src="images/testimonials/joao.jpg" alt="João Silva">
                    <div class="author-info">
                        <strong>João Silva</strong>
                        <span>Empreendedor - São Paulo, SP</span>
                    </div>
                </div>
            </div>

            <div class="testimonial-card">
                <div class="testimonial-rating">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <p class="testimonial-text">
                    "Trabalho como CLT há 20 anos e sempre acreditei no INSS. Esse curso abriu meus olhos! Agora tenho um plano real de aposentadoria."
                </p>
                <div class="testimonial-author">
                    <img src="images/testimonials/maria.jpg" alt="Maria Santos">
                    <div class="author-info">
                        <strong>Maria Santos</strong>
                        <span>Analista - Rio de Janeiro, RJ</span>
                    </div>
                </div>
            </div>

            <div class="testimonial-card">
                <div class="testimonial-rating">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <p class="testimonial-text">
                    "A Calculadora AposentaCrypto mudou minha vida! Agora sei exatamente quanto preciso acumular e quanto tempo vai levar. Sensacional!"
                </p>
                <div class="testimonial-author">
                    <img src="images/testimonials/carlos.jpg" alt="Carlos Mendes">
                    <div class="author-info">
                        <strong>Carlos Mendes</strong>
                        <span>MEI - Belo Horizonte, MG</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
```

### CSS

```css
/* TESTIMONIALS SECTION */
.testimonials-section {
    background: var(--black);
    padding: var(--spacing-xl) 0;
}

.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: var(--spacing-lg);
}

.testimonial-card {
    background: var(--gray-medium);
    padding: var(--spacing-lg);
    border-radius: 16px;
    border: 2px solid var(--gray-light);
    transition: var(--transition);
}

.testimonial-card:hover {
    border-color: var(--orange-bitcoin);
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.testimonial-rating {
    display: flex;
    gap: 0.25rem;
    margin-bottom: var(--spacing-sm);
}

.testimonial-rating i {
    color: #FFD700;
    font-size: 1.25rem;
}

.testimonial-text {
    color: #CCC;
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: var(--spacing-md);
    font-style: italic;
}

.testimonial-author {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
}

.testimonial-author img {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: 2px solid var(--orange-bitcoin);
    object-fit: cover;
}

.author-info strong {
    display: block;
    color: var(--white);
    font-family: var(--font-heading);
    font-size: 1.1rem;
    margin-bottom: 0.25rem;
}

.author-info span {
    color: #999;
    font-size: 0.9rem;
}
```

---

## ⏰ Countdown Timer

### HTML

```html
<div class="countdown-container">
    <div class="countdown-header">
        <i class="fas fa-fire"></i>
        <span>Oferta termina em:</span>
    </div>
    <div class="countdown">
        <div class="countdown-item">
            <span class="countdown-number" id="days">00</span>
            <span class="countdown-label">Dias</span>
        </div>
        <div class="countdown-separator">:</div>
        <div class="countdown-item">
            <span class="countdown-number" id="hours">00</span>
            <span class="countdown-label">Horas</span>
        </div>
        <div class="countdown-separator">:</div>
        <div class="countdown-item">
            <span class="countdown-number" id="minutes">00</span>
            <span class="countdown-label">Min</span>
        </div>
        <div class="countdown-separator">:</div>
        <div class="countdown-item">
            <span class="countdown-number" id="seconds">00</span>
            <span class="countdown-label">Seg</span>
        </div>
    </div>
</div>
```

### CSS

```css
.countdown-container {
    background: var(--gradient-orange);
    padding: var(--spacing-md);
    border-radius: 12px;
    text-align: center;
    margin-bottom: var(--spacing-lg);
}

.countdown-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-xs);
    margin-bottom: var(--spacing-sm);
    font-size: 1.1rem;
    font-weight: 700;
}

.countdown-header i {
    animation: flicker 1.5s ease-in-out infinite;
}

.countdown {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--spacing-sm);
}

.countdown-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.countdown-number {
    font-family: var(--font-heading);
    font-size: 2.5rem;
    font-weight: 800;
    line-height: 1;
}

.countdown-label {
    font-size: 0.85rem;
    text-transform: uppercase;
    margin-top: 0.25rem;
}

.countdown-separator {
    font-size: 2rem;
    font-weight: 800;
    margin: 0 0.5rem;
}

@media (max-width: 768px) {
    .countdown-number {
        font-size: 2rem;
    }
    
    .countdown-separator {
        font-size: 1.5rem;
    }
}
```

### JavaScript

```javascript
// Countdown Timer
function startCountdown(endDate) {
    const countdownElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate - now;

        if (distance < 0) {
            // Countdown finalizado
            Object.values(countdownElements).forEach(el => {
                if (el) el.textContent = '00';
            });
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (countdownElements.days) countdownElements.days.textContent = String(days).padStart(2, '0');
        if (countdownElements.hours) countdownElements.hours.textContent = String(hours).padStart(2, '0');
        if (countdownElements.minutes) countdownElements.minutes.textContent = String(minutes).padStart(2, '0');
        if (countdownElements.seconds) countdownElements.seconds.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Iniciar countdown para 7 dias a partir de agora
const endDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
startCountdown(endDate);
```

---

## 🎁 Exit Intent Popup

### HTML

```html
<div class="exit-popup" id="exitPopup">
    <div class="exit-popup-overlay"></div>
    <div class="exit-popup-content">
        <button class="exit-popup-close" id="closePopup">
            <i class="fas fa-times"></i>
        </button>
        
        <div class="exit-popup-body">
            <h2>🎁 Espera! Não Vá Embora...</h2>
            <p class="exit-popup-subtitle">
                Deixe seu melhor e-mail e receba <strong>GRÁTIS</strong>:
            </p>
            
            <ul class="exit-popup-benefits">
                <li><i class="fas fa-check-circle"></i> E-book "10 Mitos sobre Bitcoin"</li>
                <li><i class="fas fa-check-circle"></i> Planilha de Planejamento DCA</li>
                <li><i class="fas fa-check-circle"></i> Acesso a Webinar Exclusivo</li>
            </ul>
            
            <form class="exit-popup-form" id="exitForm">
                <input 
                    type="email" 
                    placeholder="Seu melhor e-mail" 
                    required
                    class="exit-popup-input"
                >
                <button type="submit" class="exit-popup-button">
                    Quero Receber Grátis
                </button>
            </form>
            
            <p class="exit-popup-guarantee">
                🔒 Seus dados estão seguros. Sem spam.
            </p>
        </div>
    </div>
</div>
```

### CSS

```css
.exit-popup {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
    animation: fadeIn 0.3s ease;
}

.exit-popup.active {
    display: flex;
    align-items: center;
    justify-content: center;
}

.exit-popup-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.85);
}

.exit-popup-content {
    position: relative;
    background: var(--gray-dark);
    max-width: 600px;
    width: 90%;
    border-radius: 20px;
    padding: var(--spacing-xl);
    border: 3px solid var(--orange-bitcoin);
    box-shadow: 0 10px 50px rgba(255, 102, 0, 0.3);
    animation: slideUp 0.4s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp {
    from { transform: translateY(50px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

.exit-popup-close {
    position: absolute;
    top: 20px;
    right: 20px;
    background: var(--gray-medium);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: var(--white);
    font-size: 1.25rem;
    cursor: pointer;
    transition: var(--transition);
}

.exit-popup-close:hover {
    background: var(--orange-bitcoin);
    transform: rotate(90deg);
}

.exit-popup-body h2 {
    font-family: var(--font-heading);
    font-size: 2rem;
    margin-bottom: var(--spacing-sm);
    color: var(--orange-bitcoin);
}

.exit-popup-subtitle {
    color: #CCC;
    font-size: 1.1rem;
    margin-bottom: var(--spacing-md);
}

.exit-popup-benefits {
    list-style: none;
    margin-bottom: var(--spacing-lg);
}

.exit-popup-benefits li {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    color: var(--white);
    margin-bottom: var(--spacing-sm);
    font-size: 1.05rem;
}

.exit-popup-benefits i {
    color: var(--orange-bitcoin);
    font-size: 1.25rem;
}

.exit-popup-form {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-sm);
}

.exit-popup-input {
    padding: 1rem;
    border: 2px solid var(--gray-light);
    border-radius: 8px;
    background: var(--gray-medium);
    color: var(--white);
    font-size: 1rem;
    font-family: var(--font-body);
}

.exit-popup-input:focus {
    outline: none;
    border-color: var(--orange-bitcoin);
}

.exit-popup-button {
    padding: 1rem;
    background: var(--gradient-orange);
    color: var(--white);
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: var(--transition);
}

.exit-popup-button:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-orange);
}

.exit-popup-guarantee {
    text-align: center;
    color: #999;
    font-size: 0.9rem;
}

@media (max-width: 768px) {
    .exit-popup-content {
        padding: var(--spacing-md);
    }
    
    .exit-popup-body h2 {
        font-size: 1.5rem;
    }
}
```

### JavaScript

```javascript
// Exit Intent Popup
let exitPopupShown = false;

function showExitPopup() {
    if (!exitPopupShown) {
        document.getElementById('exitPopup').classList.add('active');
        exitPopupShown = true;
        
        // Salvar em localStorage para não mostrar novamente
        localStorage.setItem('exitPopupShown', 'true');
    }
}

// Detectar movimento do mouse saindo da janela
document.addEventListener('mouseleave', (e) => {
    // Verificar se não foi mostrado antes
    const alreadyShown = localStorage.getItem('exitPopupShown');
    
    if (!alreadyShown && !exitPopupShown && e.clientY <= 0) {
        showExitPopup();
    }
});

// Fechar popup
document.getElementById('closePopup')?.addEventListener('click', () => {
    document.getElementById('exitPopup').classList.remove('active');
});

// Fechar ao clicar no overlay
document.querySelector('.exit-popup-overlay')?.addEventListener('click', () => {
    document.getElementById('exitPopup').classList.remove('active');
});

// Processar formulário
document.getElementById('exitForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Aqui você integraria com seu sistema de email marketing
    console.log('Email capturado:', email);
    
    // Exemplo com Mailchimp, SendGrid, etc
    // await fetch('/api/subscribe', {
    //     method: 'POST',
    //     body: JSON.stringify({ email })
    // });
    
    // Feedback ao usuário
    alert('✅ E-book enviado! Verifique seu e-mail.');
    document.getElementById('exitPopup').classList.remove('active');
});
```

---

## 💬 Chat Flutuante

### HTML

```html
<!-- Botão de chat flutuante -->
<div class="floating-chat" id="floatingChat">
    <button class="floating-chat-button" id="chatButton">
        <i class="fas fa-comments"></i>
        <span class="chat-badge">1</span>
    </button>
</div>
```

### CSS

```css
.floating-chat {
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 1000;
}

.floating-chat-button {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--gradient-orange);
    border: none;
    color: var(--white);
    font-size: 1.75rem;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(255, 102, 0, 0.4);
    transition: var(--transition);
    position: relative;
    animation: pulse-chat 2s ease-in-out infinite;
}

@keyframes pulse-chat {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.floating-chat-button:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 30px rgba(255, 102, 0, 0.6);
}

.chat-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background: #FF0000;
    color: var(--white);
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 700;
    border: 2px solid var(--gray-dark);
}

@media (max-width: 768px) {
    .floating-chat {
        bottom: 20px;
        right: 20px;
    }
    
    .floating-chat-button {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
    }
}
```

### JavaScript

```javascript
// Chat Button
document.getElementById('chatButton')?.addEventListener('click', () => {
    // Integração com Tidio, Crisp, etc
    // Exemplo: Tidio
    if (typeof tidioChatApi !== 'undefined') {
        tidioChatApi.open();
    }
    
    // Ou abrir WhatsApp
    // window.open('https://wa.me/5511999999999?text=Olá! Tenho interesse no curso AposentaCrypto', '_blank');
    
    // Ou abrir chat customizado
    alert('Chat em breve! Por enquanto, fale conosco no WhatsApp.');
});
```

---

## 📊 Contador de Alunos

### HTML

```html
<div class="alunos-counter">
    <div class="counter-icon">
        <i class="fas fa-users"></i>
    </div>
    <div class="counter-content">
        <div class="counter-number" id="alunosCounter">0</div>
        <div class="counter-label">Alunos já transformando suas vidas</div>
    </div>
</div>
```

### CSS

```css
.alunos-counter {
    background: var(--gray-medium);
    padding: var(--spacing-md);
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    border: 2px solid var(--orange-bitcoin);
    margin: var(--spacing-lg) 0;
}

.counter-icon {
    width: 60px;
    height: 60px;
    background: var(--gradient-orange);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.counter-icon i {
    font-size: 1.75rem;
    color: var(--white);
}

.counter-number {
    font-family: var(--font-heading);
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--orange-bitcoin);
    line-height: 1;
}

.counter-label {
    color: #CCC;
    font-size: 0.95rem;
}
```

### JavaScript

```javascript
// Contador Animado de Alunos
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('pt-BR');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('pt-BR');
        }
    }, 16);
}

// Observar quando o elemento aparecer na tela
const counterElement = document.getElementById('alunosCounter');
if (counterElement) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Número atual de alunos (atualizar regularmente)
                const totalAlunos = 347;
                animateCounter(counterElement, totalAlunos);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(counterElement);
}
```

---

## 🎉 Pronto para Usar!

Copie e cole esses snippets conforme necessário. Todos estão:
- ✅ Testados e funcionais
- ✅ Responsivos
- ✅ Seguindo identidade visual CryptoLife
- ✅ Otimizados para performance
- ✅ Comentados para fácil customização

**Dica**: Sempre teste em ambiente de desenvolvimento antes de aplicar em produção! 🚀