/**
 * SCRIPT.JS - Funcionalidades do Portfólio
 * Inclui:
 * 1. Menu responsivo (mobile)
 * 2. Alternância de tema claro/escuro
 * 3. Validação do formulário de contato
 * 4. Simulação de envio com modal
 * 5. Scroll suave para âncoras
 */

// Aguardar o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== 1. MENU RESPONSIVO ====================
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenu.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }
    
    // Fechar menu ao clicar em um link (mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileMenu?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // ==================== 2. TEMA CLARO/ESCURO ====================
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Verificar preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        updateThemeIcon(true);
    }
    
    function updateThemeIcon(isDark) {
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                if (isDark) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            }
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.toggle('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
        });
    }
    
    // ==================== 3. FORMULÁRIO DE CONTATO ====================
    const form = document.getElementById('contact-form');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const mensagemInput = document.getElementById('mensagem');
    const nomeError = document.getElementById('nome-error');
    const emailError = document.getElementById('email-error');
    const mensagemError = document.getElementById('mensagem-error');
    
    // Modal elements
    const modal = document.getElementById('modal');
    const modalMessage = document.getElementById('modal-message');
    const modalClose = document.querySelector('.modal-close');
    
    function showModal(message, isSuccess = true) {
        if (modalMessage) modalMessage.textContent = message;
        if (modal) modal.style.display = 'flex';
        
        if (isSuccess) {
            setTimeout(() => {
                if (modal) modal.style.display = 'none';
            }, 3000);
        }
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            if (modal) modal.style.display = 'none';
        }
    });
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function validateForm() {
        let isValid = true;
        
        if (nomeError) nomeError.textContent = '';
        if (emailError) emailError.textContent = '';
        if (mensagemError) mensagemError.textContent = '';
        
        if (!nomeInput?.value.trim()) {
            if (nomeError) nomeError.textContent = 'Por favor, preencha o campo nome.';
            isValid = false;
        } else if (nomeInput.value.trim().length < 2) {
            if (nomeError) nomeError.textContent = 'Nome deve ter pelo menos 2 caracteres.';
            isValid = false;
        }
        
        if (!emailInput?.value.trim()) {
            if (emailError) emailError.textContent = 'Por favor, preencha o campo e-mail.';
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            if (emailError) emailError.textContent = 'Por favor, insira um e-mail válido (ex: usuario@dominio.com).';
            isValid = false;
        }
        
        if (!mensagemInput?.value.trim()) {
            if (mensagemError) mensagemError.textContent = 'Por favor, preencha o campo mensagem.';
            isValid = false;
        } else if (mensagemInput.value.trim().length < 10) {
            if (mensagemError) mensagemError.textContent = 'Mensagem deve ter pelo menos 10 caracteres.';
            isValid = false;
        }
        
        return isValid;
    }
    
    function clearForm() {
        if (nomeInput) nomeInput.value = '';
        if (emailInput) emailInput.value = '';
        if (mensagemInput) mensagemInput.value = '';
    }
    
    function simulateSubmit() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(true);
            }, 500);
        });
    }
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (validateForm()) {
                await simulateSubmit();
                showModal('✓ Mensagem enviada com sucesso! Entrarei em contato em breve.', true);
                clearForm();
            } else {
                showModal('✗ Por favor, corrija os erros no formulário antes de enviar.', false);
            }
        });
    }
    
    // ==================== 4. SCROLL SUAVE PARA ÂNCORAS ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#' || targetId === '') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ==================== 5. DESTAQUE DO LINK ATIVO ====================
    function highlightActiveLink() {
        const sections = document.querySelectorAll('section');
        const navLinksActive = document.querySelectorAll('.nav-link');
        
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinksActive.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.substring(1) === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveLink);
    window.addEventListener('load', highlightActiveLink);
    
    console.log('Site carregado com sucesso! Portfólio de Fabrício Sprenger');
});