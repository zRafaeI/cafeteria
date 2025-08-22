// JAVASCRIPT - AROMA CAFÉ CORRIGIDO
// Funcionalidades e Animações Interativas SEM conflitos de scroll

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== CORREÇÃO PRINCIPAL - SISTEMA DE ANIMAÇÃO SIMPLIFICADO ==========
    
    // REMOVIDO: Timeout problemático que forçava visibilidade
    // REMOVIDO: Sistema conflitante de classes .visible
    
    // Novo sistema: Elementos começam visíveis, apenas se tornam invisíveis quando necessário
    function initAnimations() {
        const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
        
        // Primeiro, marcar elementos como hidden baseado na posição
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = (rect.top < window.innerHeight && rect.bottom > 0);
            
            if (!isVisible) {
                el.classList.add('hidden');
            }
        });
        
        // Depois de 100ms, iniciar o observer
        setTimeout(() => {
            setupIntersectionObserver();
        }, 100);
    }

    // ========== NAVEGAÇÃO E SCROLL SUAVE ==========
    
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

    // ========== HEADER CORRIGIDO ==========
    
    const header = document.getElementById('header');
    let lastScrollTop = 0;
    let ticking = false;

    function updateHeader() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // CORREÇÃO: Apenas mudanças de estilo, sem transforms problemáticos
        if (scrollTop > 100) {
            header.style.background = 'rgba(44, 24, 16, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(44, 24, 16, 0.3)';
        } else {
            header.style.background = 'rgba(44, 24, 16, 0.95)';
            header.style.boxShadow = 'none';
        }

        // REMOVIDO: Transform que causava problemas de scroll
        // Agora o header fica sempre visível
        
        lastScrollTop = scrollTop;
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });

    // ========== INTERSECTION OBSERVER CORRIGIDO ==========
    
    function setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                // CORREÇÃO: Sistema mais simples e confiável
                if (entry.isIntersecting) {
                    entry.target.classList.remove('hidden');
                    entry.target.classList.add('animate');
                    // Parar de observar após animação
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observar apenas elementos que estão hidden
        document.querySelectorAll('.fade-in.hidden, .slide-in-left.hidden, .slide-in-right.hidden').forEach(el => {
            observer.observe(el);
        });
    }

    // ========== EFEITOS DE HOVER SIMPLIFICADOS ==========
    
    // Efeitos nos items do menu - CORRIGIDOS para evitar conflitos
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', function(e) {
            // CORREÇÃO: Transform mais simples
            this.style.transform = 'translateY(-5px)';
        });

        item.addEventListener('mouseleave', function(e) {
            this.style.transform = 'translateY(0)';
        });

        // REMOVIDO: Efeito de inclinação complexo que causava problemas
    });

    // Animações dos itens de contato - SIMPLIFICADAS
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ========== ANIMAÇÃO DO LOGO ==========
    
    document.querySelector('.logo').addEventListener('click', function(e) {
        e.preventDefault();
        this.style.animation = 'none';
        this.offsetHeight; // Trigger reflow
        this.style.animation = 'textGlow 0.5s ease-in-out';
        
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });

    // ========== EFEITO DE PARTÍCULAS NO BOTÃO CTA ==========
    
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', function(e) {
        // Criar efeito de partículas
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #D4AF37;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
            `;
            
            const rect = this.getBoundingClientRect();
            particle.style.left = (rect.left + rect.width / 2) + 'px';
            particle.style.top = (rect.top + rect.height / 2) + 'px';
            
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 10;
            const velocity = 100 + Math.random() * 50;
            
            particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                { 
                    transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            }).addEventListener('finish', () => {
                particle.remove();
            });
        }
    });

    // ========== EFEITO PARALLAX REMOVIDO ==========
    
    // CORREÇÃO: Efeito parallax problemático foi REMOVIDO completamente
    // Era a principal causa dos problemas de scroll
    
    // ========== ANIMAÇÃO DE VAPOR DE CAFÉ ==========
    
    function createSteam() {
        const steamContainer = document.createElement('div');
        steamContainer.style.cssText = `
            position: absolute;
            top: 20%;
            left: 50%;
            width: 2px;
            height: 50px;
            pointer-events: none;
            z-index: 1;
        `;

        for (let i = 0; i < 3; i++) {
            const steamLine = document.createElement('div');
            steamLine.style.cssText = `
                position: absolute;
                width: 2px;
                height: 20px;
                background: linear-gradient(to top, rgba(245,245,220,0.8), transparent);
                border-radius: 50%;
                animation: steam ${2 + i * 0.5}s ease-in-out infinite;
                animation-delay: ${i * 0.3}s;
                left: ${i * 3 - 3}px;
            `;
            steamContainer.appendChild(steamLine);
        }

        const coffeePlaceholder = document.querySelector('.about-image .coffee-placeholder');
        if (coffeePlaceholder) {
            coffeePlaceholder.appendChild(steamContainer);
        }
    }

    createSteam();

    // ========== TRILHA DE GRÃOS DE CAFÉ NO CURSOR - OTIMIZADA ==========
    
    let isMouseMoving = false;
    let mouseTimer = null;

    document.addEventListener('mousemove', function(e) {
        if (!isMouseMoving) {
            isMouseMoving = true;
            
            // CORREÇÃO: Reduzir frequência para melhor performance
            if (Math.random() > 0.98) {
                const bean = document.createElement('div');
                bean.style.cssText = `
                    position: fixed;
                    width: 6px;
                    height: 6px;
                    background: #D4AF37;
                    border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
                    pointer-events: none;
                    z-index: 9999;
                    opacity: 0.6;
                    left: ${e.clientX}px;
                    top: ${e.clientY}px;
                `;
                
                document.body.appendChild(bean);
                
                bean.animate([
                    { 
                        opacity: 0.6,
                        transform: 'scale(1) rotate(0deg)'
                    },
                    { 
                        opacity: 0,
                        transform: 'scale(0) rotate(180deg)'
                    }
                ], {
                    duration: 1500,
                    easing: 'ease-out'
                }).addEventListener('finish', () => {
                    bean.remove();
                });
            }
        }

        clearTimeout(mouseTimer);
        mouseTimer = setTimeout(() => {
            isMouseMoving = false;
        }, 100);
    });

    // ========== ANIMAÇÕES ESCALONADAS ==========
    
    function staggerAnimation(elements, delay = 100) {
        elements.forEach((el, index) => {
            el.style.transitionDelay = `${index * delay}ms`;
        });
    }

    // Aplicar animação escalonada aos itens do menu
    const menuItems = document.querySelectorAll('.menu-item');
    staggerAnimation(menuItems, 150);

    // Aplicar animação escalonada aos itens de contato
    const contactItems = document.querySelectorAll('.contact-item');
    staggerAnimation(contactItems, 200);

    // ========== EFEITO MAGNÉTICO SIMPLIFICADO ==========
    
    function addMagneticEffect(element) {
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);
            
            // CORREÇÃO: Movimento mais sutil
            const moveX = x * 0.1;
            const moveY = y * 0.1;
            
            this.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    }

    // Aplicar efeito magnético aos links sociais
    document.querySelectorAll('.social-links a').forEach(addMagneticEffect);

    // ========== EFEITO DE DIGITAÇÃO ==========
    
    const heroSubtitle = document.querySelector('.hero p');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        
        function typeWriter(element, text, speed = 100) {
            element.textContent = '';
            let i = 0;
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            
            setTimeout(type, 1500); // Iniciar após a animação do hero
        }

        typeWriter(heroSubtitle, originalText, 80);
    }

    // ========== BARRA DE PROGRESSO DE SCROLL ==========
    
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #D4AF37, #B8860B);
        z-index: 10000;
        transition: width 0.1s ease;
        width: 0%;
    `;
    document.body.appendChild(progressBar);

    let progressTicking = false;
    function updateProgress() {
        const scrollProgress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = Math.min(100, Math.max(0, scrollProgress)) + '%';
        progressTicking = false;
    }

    window.addEventListener('scroll', function() {
        if (!progressTicking) {
            requestAnimationFrame(updateProgress);
            progressTicking = true;
        }
    });

    // ========== LOADING ANIMATION REMOVIDA ==========
    
    // CORREÇÃO: Loading animation de 2 segundos foi REMOVIDA
    // Era uma das causas dos problemas de visibilidade inicial

    // ========== EASTER EGG - CÓDIGO KONAMI ==========
    
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Animação especial de chuva de café
            for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                    const coffeeDrop = document.createElement('div');
                    coffeeDrop.innerHTML = '☕';
                    coffeeDrop.style.cssText = `
                        position: fixed;
                        top: -50px;
                        left: ${Math.random() * 100}vw;
                        font-size: ${Math.random() * 20 + 20}px;
                        pointer-events: none;
                        z-index: 10000;
                        animation: coffeeRain 3s linear forwards;
                    `;
                    
                    document.body.appendChild(coffeeDrop);
                    
                    setTimeout(() => coffeeDrop.remove(), 3000);
                }, i * 100);
            }
            
            konamiCode = [];
            
            // Mostrar mensagem especial
            const specialMessage = document.createElement('div');
            specialMessage.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(44, 24, 16, 0.9);
                color: #D4AF37;
                padding: 2rem;
                border-radius: 15px;
                font-family: Georgia, serif;
                font-size: 1.5rem;
                text-align: center;
                z-index: 15000;
                backdrop-filter: blur(10px);
                border: 2px solid #D4AF37;
            `;
            specialMessage.innerHTML = '🎉 Você descobriu o segredo do Aroma Café! 🎉<br><small>Ganhe 10% de desconto na sua próxima compra!</small>';
            
            document.body.appendChild(specialMessage);
            
            setTimeout(() => {
                specialMessage.style.opacity = '0';
                specialMessage.style.transition = 'opacity 0.5s ease';
                setTimeout(() => specialMessage.remove(), 500);
            }, 4000);
        }
    });

    // ========== DETECTOR DE PERFORMANCE OTIMIZADO ==========
    
    let lastTime = performance.now();
    let frameCount = 0;
    let fps = 60;

    function calculateFPS() {
        frameCount++;
        const currentTime = performance.now();
        
        if (currentTime >= lastTime + 1000) {
            fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
            frameCount = 0;
            lastTime = currentTime;
            
            // CORREÇÃO: Limite mais baixo para ativar modo de baixa performance
            if (fps < 20) {
                console.warn('⚠️ Performance baixa detectada. Reduzindo animações...');
                document.body.classList.add('low-performance');
            }
        }
        
        requestAnimationFrame(calculateFPS);
    }

    // CORREÇÃO: Iniciar FPS monitor apenas em modo debug
    if (window.location.search.includes('debug')) {
        requestAnimationFrame(calculateFPS);
    }

    // ========== ACESSIBILIDADE APRIMORADA ==========
    
    // Detectar se o usuário prefere movimento reduzido
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.1s');
        console.log('♿ Modo de acessibilidade: Animações reduzidas');
    }

    // Navegação por teclado melhorada
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
        
        // Atalhos de teclado
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
                    break;
                case '2':
                    e.preventDefault();
                    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
                    break;
                case '3':
                    e.preventDefault();
                    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
                    break;
                case '4':
                    e.preventDefault();
                    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
                    break;
            }
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // ========== SISTEMA DE FEEDBACK VISUAL PARA CLIQUES ==========
    
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' || e.target.closest('a')) {
            // Criar ripple effect
            const ripple = document.createElement('div');
            
            ripple.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: rgba(212, 175, 55, 0.6);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                left: ${e.clientX - 10}px;
                top: ${e.clientY - 10}px;
                animation: ripple 0.6s ease-out forwards;
            `;
            
            document.body.appendChild(ripple);
            
            // CSS para o ripple
            if (!document.querySelector('#ripple-style')) {
                const rippleStyle = document.createElement('style');
                rippleStyle.id = 'ripple-style';
                rippleStyle.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(rippleStyle);
            }
            
            setTimeout(() => ripple.remove(), 600);
        }
    });

    // ========== PREVENÇÃO DE COMPORTAMENTOS INDESEJADOS ==========
    
    // Prevenção de zoom em dispositivos móveis
    document.addEventListener('touchstart', function(event) {
        if (event.touches.length > 1) {
            event.preventDefault();
        }
    });

    // Detectar se é dispositivo móvel
    function isMobile() {
        return window.innerWidth <= 768;
    }

    // Otimização para redimensionamento
    window.addEventListener('resize', function() {
        // Debounce para evitar muitas chamadas
        clearTimeout(window.resizeTimeout);
        window.resizeTimeout = setTimeout(() => {
            // Reagrupar elementos se necessário
            initAnimations();
        }, 250);
    });

    // ========== CONSOLE EASTER EGGS ==========
    
    console.log('%c☕ Aroma Café - Site CORRIGIDO carregado com sucesso! ☕', 'color: #D4AF37; font-size: 20px; font-weight: bold;');
    console.log('%c🔧 Correções aplicadas:', 'color: #8D6E63; font-size: 14px; font-weight: bold;');
    console.log('%c  • Animações de scroll simplificadas', 'color: #5D4037; font-size: 12px;');
    console.log('%c  • Efeito parallax problemático removido', 'color: #5D4037; font-size: 12px;');
    console.log('%c  • Header com transforms corrigidos', 'color: #5D4037; font-size: 12px;');
    console.log('%c  • Sistema de visibilidade otimizado', 'color: #5D4037; font-size: 12px;');
    console.log('%c  • Loading animation removida', 'color: #5D4037; font-size: 12px;');
    console.log('%c💫 Dica secreta: Tente o código Konami (↑↑↓↓←→←→BA) para uma surpresa especial!', 'color: #8D6E63; font-size: 14px;');
    console.log('%c⌨️ Atalhos: Ctrl+1 (Início), Ctrl+2 (Sobre), Ctrl+3 (Menu), Ctrl+4 (Contato)', 'color: #8D6E63; font-size: 12px;');

    // ========== INICIALIZAÇÃO FINAL ==========
    
    // Inicializar sistema de animações
    initAnimations();
    
    console.log('✅ Todas as funcionalidades do Aroma Café foram inicializadas SEM conflitos!');
    
});