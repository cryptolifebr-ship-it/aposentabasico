// ===================================
// FAQ ACCORDION
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Fechar outros itens
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle item atual
            item.classList.toggle('active');
        });
    });
});

// ===================================
// SMOOTH SCROLL
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===================================
// HEADER SCROLL EFFECT
// ===================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// CTA TRACKING (Opcional - Google Analytics)
// ===================================
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        const ctaType = this.classList.contains('cta-primary') ? 'Vista' : 'Parcelado';
        
        // Se você tiver Google Analytics configurado:
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click_cta', {
                'event_category': 'CTA',
                'event_label': ctaType,
                'value': ctaType === 'Vista' ? 976 : 1171.20
            });
        }
        
        console.log(`CTA Clicked: ${ctaType}`);
    });
});

// ===================================
// ANIMATION ON SCROLL
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos cards
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.problema-card, .method-card, .modulo-card, .perfil-card, .bonus-card, .instrutor-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// VIDEO PLACEHOLDER CLICK
// ===================================
const videoPlaceholder = document.querySelector('.video-placeholder');
if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', function() {
        // Aqui você pode adicionar o embed do vídeo real
        // Por exemplo, substituir por um iframe do YouTube/Vimeo
        alert('Aqui será incorporado o vídeo de apresentação do curso!');
        
        // Exemplo de como você substituiria pelo vídeo real:
        // const videoId = 'SEU_VIDEO_ID_AQUI';
        // this.innerHTML = `
        //     <iframe 
        //         width="100%" 
        //         height="450" 
        //         src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
        //         frameborder="0" 
        //         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        //         allowfullscreen>
        //     </iframe>
        // `;
    });
}

// ===================================
// COUNTDOWN TIMER (Opcional - para urgência)
// ===================================
function startCountdown(duration, display) {
    let timer = duration, hours, minutes, seconds;
    setInterval(function () {
        hours = parseInt(timer / 3600, 10);
        minutes = parseInt((timer % 3600) / 60, 10);
        seconds = parseInt(timer % 60, 10);

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        if (display) {
            display.textContent = hours + ":" + minutes + ":" + seconds;
        }

        if (--timer < 0) {
            timer = duration;
        }
    }, 1000);
}

// Se quiser adicionar um timer de urgência:
// const countdownDisplay = document.querySelector('#countdown');
// const twentyFourHours = 24 * 60 * 60; // 24 horas em segundos
// startCountdown(twentyFourHours, countdownDisplay);

// ===================================
// MOBILE MENU (caso adicione menu móvel)
// ===================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// ===================================
// PREVENT SPAM CLICKS
// ===================================
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('processing')) {
            e.preventDefault();
            return;
        }
        
        this.classList.add('processing');
        
        // Remove a classe após 3 segundos para permitir novo clique
        setTimeout(() => {
            this.classList.remove('processing');
        }, 3000);
    });
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🚀 CryptoLife - AposentaCrypto', 'color: #FF6600; font-size: 24px; font-weight: bold;');
console.log('%cA liberdade é individual, mas transforma o coletivo.', 'color: #FFFFFF; font-size: 14px;');
console.log('%c₿ Desenvolvido para transformar vidas através da educação financeira.', 'color: #CCCCCC; font-size: 12px;');