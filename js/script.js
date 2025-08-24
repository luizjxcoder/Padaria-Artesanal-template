// Animações na carga da página
document.addEventListener('DOMContentLoaded', () => {
    // Animação inicial do header (já tem a classe fade-in-slide-down no CSS)
    
    // Animação inicial da seção hero com delay
    setTimeout(() => {
        const heroText = document.querySelector('.hero-text');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroText) heroText.classList.add('animate');
        if (heroImage) {
            setTimeout(() => {
                heroImage.classList.add('animate');
            }, 200);
        }
    }, 300);
});

// Intersection Observer para animações ao entrar na tela
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Adiciona delay baseado no stagger-animation
            const delay = element.style.getPropertyValue('--delay') || '0s';
            const delayMs = parseFloat(delay) * 1000;
            
            setTimeout(() => {
                element.classList.add('animate');
            }, delayMs);
            
            // Para de observar o elemento após a animação
            animationObserver.unobserve(element);
        }
    });
}, observerOptions);

// Observar todos os elementos com classes de animação
const elementsToAnimate = document.querySelectorAll('.slide-up-fade, .scale-in, .slide-in-left, .slide-in-right');
elementsToAnimate.forEach(element => {
    animationObserver.observe(element);
});

// Smooth scrolling para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efeito de parallax suave para a seção highlight
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.highlight');
    
    if (parallax) {
        const rect = parallax.getBoundingClientRect();
        const speed = scrolled * 0.3;
        
        // Só aplica o parallax quando a seção está visível
        if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
            parallax.style.transform = `translateY(${speed}px)`;
        }
    }
    
    ticking = false;
}

function requestParallaxUpdate() {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

window.addEventListener('scroll', requestParallaxUpdate);

// Animações de hover aprimoradas para botões
document.querySelectorAll('.btn-primary, .btn-secondary, .cta-button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
        this.style.boxShadow = '0 8px 25px rgba(44, 85, 48, 0.3)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
    });
    
    // Efeito de clique
    button.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(-1px) scale(0.98)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
    });
});

// Animações de hover para cards
document.querySelectorAll('.produto-card, .card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    });
});

// Menu mobile responsivo aprimorado
const createMobileMenu = () => {
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');
    
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.mobile-menu-toggle')) {
            const menuToggle = document.createElement('button');
            menuToggle.className = 'mobile-menu-toggle';
            menuToggle.innerHTML = '☰';
            menuToggle.style.cssText = `
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #2c5530;
                display: block;
                transition: transform 0.3s ease;
            `;
            
            header.querySelector('.container').appendChild(menuToggle);
            
            let isMenuOpen = false;
            
            menuToggle.addEventListener('click', () => {
                isMenuOpen = !isMenuOpen;
                nav.style.display = isMenuOpen ? 'block' : 'none';
                menuToggle.style.transform = isMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)';
                
                // Animação do menu
                if (isMenuOpen) {
                    nav.style.opacity = '0';
                    nav.style.transform = 'translateY(-10px)';
                    setTimeout(() => {
                        nav.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        nav.style.opacity = '1';
                        nav.style.transform = 'translateY(0)';
                    }, 10);
                }
            });
        }
    } else {
        // Remove o botão mobile se a tela for maior
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        if (mobileToggle) {
            mobileToggle.remove();
        }
        nav.style.display = '';
        nav.style.opacity = '';
        nav.style.transform = '';
    }
};

// Animação de loading suave
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Otimização de performance para scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Código adicional de scroll se necessário
    }, 10);
});

window.addEventListener('resize', createMobileMenu);
document.addEventListener('DOMContentLoaded', createMobileMenu);

// Efeito de digitação para o título principal (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Ativar efeito de digitação no título principal após um delay
setTimeout(() => {
    const mainTitle = document.querySelector('.hero-text h1');
    if (mainTitle) {
        const originalText = mainTitle.textContent;
        // Descomente a linha abaixo para ativar o efeito de digitação
        // typeWriter(mainTitle, originalText, 80);
    }
}, 1000);


// Funcionalidade do botão "Fale Conosco"
document.addEventListener('DOMContentLoaded', () => {
    const btnFaleConosco = document.querySelector('.btn-fale-conosco');
    if (btnFaleConosco) {
        btnFaleConosco.addEventListener('click', () => {
            const contatoSection = document.querySelector('#contato');
            if (contatoSection) {
                contatoSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});

// Funcionalidade do formulário de contato
const contatoForm = document.getElementById('contatoForm');
if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simular envio do formulário
        const btnEnviar = this.querySelector('.btn-enviar');
        const originalText = btnEnviar.innerHTML;
        
        // Feedback visual de envio
        btnEnviar.innerHTML = '<span>Enviando...</span> <span>⏳</span>';
        btnEnviar.disabled = true;
        
        // Simular delay de envio
        setTimeout(() => {
            btnEnviar.innerHTML = '<span>Enviado!</span> <span>✅</span>';
            btnEnviar.style.background = '#28a745';
            
            // Resetar formulário após 2 segundos
            setTimeout(() => {
                this.reset();
                btnEnviar.innerHTML = originalText;
                btnEnviar.style.background = '#2c5530';
                btnEnviar.disabled = false;
                
                // Mostrar mensagem de sucesso
                showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            }, 2000);
        }, 1500);
    });
}

// Função para mostrar notificações
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Adicionar animações CSS para notificações
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Funcionalidade do botão "Como Chegar"
const btnComoChegar = document.querySelector('.btn-como-chegar');
if (btnComoChegar) {
    btnComoChegar.addEventListener('click', () => {
        const endereco = 'Rua das Flores, 123, Jardim das Acácias, São Paulo - SP';
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;
        window.open(url, '_blank');
    });
}

// Animação de contadores na seção "Quem Somos"
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const suffix = counter.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + suffix;
            }
        };
        
        updateCounter();
    });
}

// Observer para animar contadores quando entrarem na tela
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// Validação em tempo real do formulário
const formInputs = document.querySelectorAll('#contatoForm input, #contatoForm select, #contatoForm textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', validateField);
    input.addEventListener('input', clearValidation);
});

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remove validações anteriores
    clearValidation(e);
    
    let isValid = true;
    let message = '';
    
    switch (field.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                isValid = false;
                message = 'E-mail inválido';
            }
            break;
        case 'tel':
            const phoneRegex = /^[\d\s\(\)\-\+]+$/;
            if (value && !phoneRegex.test(value)) {
                isValid = false;
                message = 'Telefone inválido';
            }
            break;
    }
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'Campo obrigatório';
    }
    
    if (!isValid) {
        showFieldError(field, message);
    }
}

function clearValidation(e) {
    const field = e.target;
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
    field.style.borderColor = '#e0e0e0';
}

function showFieldError(field, message) {
    field.style.borderColor = '#dc3545';
    
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: #dc3545;
        font-size: 0.8rem;
        margin-top: 0.25rem;
        display: block;
    `;
    
    field.parentNode.appendChild(errorElement);
}

// Máscara para telefone
const telefoneInput = document.getElementById('telefone');
if (telefoneInput) {
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
}

// Smooth scroll aprimorado para links do rodapé
document.querySelectorAll('.footer a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Efeito de hover nos links sociais
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.1)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Atualizar observer para incluir novas seções
const newElementsToAnimate = document.querySelectorAll('.quem-somos-text, .quem-somos-image, .endereco-info, .mapa-container, .contato-info, .formulario-container');
newElementsToAnimate.forEach(element => {
    animationObserver.observe(element);
});

// Lazy loading para o mapa
const mapIframe = document.querySelector('.mapa-container iframe');
if (mapIframe) {
    const mapObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // O mapa já está carregado, mas podemos adicionar uma animação
                entry.target.style.opacity = '0';
                entry.target.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                }, 100);
                mapObserver.unobserve(entry.target);
            }
        });
    });
    
    mapObserver.observe(mapIframe);
}

