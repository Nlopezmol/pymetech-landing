// ===================================
// Inicialización
// ===================================
document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollEffects();
    initFormValidation();
    initAnimations();
    initCounters();
});

// ===================================
// Navegación Móvil
// ===================================
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navToggle || !navMenu) return;

    // Toggle del menú hamburguesa
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Cambiar icono
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
}

// ===================================
// Efectos de Scroll
// ===================================
function initScrollEffects() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');

    // Cambiar estilo del header al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll suave a las secciones
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Solo aplicar scroll suave si es un enlace interno
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===================================
// Animaciones al Scroll
// ===================================
function initAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .team-card, .stat-card, .about-feature');

    if (!animatedElements.length) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===================================
// Contadores Animados
// ===================================
function initCounters() {
    const counters = document.querySelectorAll('.counter');

    if (!counters.length) return;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 segundos
                const increment = target / (duration / 16); // 60 FPS

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

// ===================================
// Validación de Formulario
// ===================================
function initFormValidation() {
    const form = document.querySelector('.contact-form');

    if (!form) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const serviceSelect = document.getElementById('service');
    const messageTextarea = document.getElementById('message');

    // Prevenir envío del formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Limpiar mensajes de error previos
        clearErrors();

        // Validar campos
        let isValid = true;

        // Validar nombre
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'El nombre es requerido');
            isValid = false;
        } else if (nameInput.value.trim().length < 3) {
            showError(nameInput, 'El nombre debe tener al menos 3 caracteres');
            isValid = false;
        }

        // Validar email
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'El email es requerido');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, 'El email no es válido');
            isValid = false;
        }

        // Validar teléfono
        if (phoneInput.value.trim() === '') {
            showError(phoneInput, 'El teléfono es requerido');
            isValid = false;
        } else if (!isValidPhone(phoneInput.value)) {
            showError(phoneInput, 'El teléfono no es válido');
            isValid = false;
        }

        // Validar servicio
        if (serviceSelect.value === '') {
            showError(serviceSelect, 'Selecciona un servicio');
            isValid = false;
        }

        // Validar mensaje
        if (messageTextarea.value.trim() === '') {
            showError(messageTextarea, 'El mensaje es requerido');
            isValid = false;
        } else if (messageTextarea.value.trim().length < 10) {
            showError(messageTextarea, 'El mensaje debe tener al menos 10 caracteres');
            isValid = false;
        }

        // Si todo es válido, enviar formulario
        if (isValid) {
            submitForm(form);
        }
    });

    // Validación en tiempo real
    nameInput.addEventListener('blur', () => validateField(nameInput));
    emailInput.addEventListener('blur', () => validateField(emailInput));
    phoneInput.addEventListener('blur', () => validateField(phoneInput));
    messageTextarea.addEventListener('blur', () => validateField(messageTextarea));
}

// Función para mostrar error
function showError(input, message) {
    const formGroup = input.parentElement;
    const existingError = formGroup.querySelector('.error-message');

    // Remover error existente si hay
    if (existingError) {
        existingError.remove();
    }

    // Crear y agregar nuevo mensaje de error
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;

    input.classList.add('error');
    formGroup.appendChild(errorElement);
}

// Limpiar errores
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const errorInputs = document.querySelectorAll('.error');

    errorMessages.forEach(error => error.remove());
    errorInputs.forEach(input => input.classList.remove('error'));
}

// Validar campo individual
function validateField(input) {
    const value = input.value.trim();
    const formGroup = input.parentElement;
    const existingError = formGroup.querySelector('.error-message');

    if (existingError) {
        existingError.remove();
        input.classList.remove('error');
    }

    if (value === '') {
        return;
    }

    if (input.type === 'email' && !isValidEmail(value)) {
        showError(input, 'El email no es válido');
    } else if (input.type === 'tel' && !isValidPhone(value)) {
        showError(input, 'El teléfono no es válido');
    }
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validar teléfono
function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{8,}$/;
    return phoneRegex.test(phone);
}

// Enviar formulario
function submitForm(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Mostrar mensaje de carga
    const submitButton = form.querySelector('.form-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;

    // Simular envío (aquí conectarías con tu backend)
    setTimeout(() => {
        // Mostrar mensaje de éxito
        showSuccessMessage(form);

        // Resetear formulario
        form.reset();

        // Restaurar botón
        submitButton.textContent = originalText;
        submitButton.disabled = false;

        // Log de datos (en producción, enviarías al servidor)
        console.log('Datos del formulario:', data);
        console.log('✅ Formulario enviado exitosamente');
    }, 2000);
}

// Mostrar mensaje de éxito
function showSuccessMessage(form) {
    // Remover mensaje existente si hay
    const existingMessage = form.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '¡Mensaje enviado con éxito! Te contactaremos pronto.';

    form.appendChild(successDiv);

    // Remover mensaje después de 5 segundos
    setTimeout(() => {
        successDiv.remove();
    }, 5000);

    // Scroll al mensaje
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===================================
// Smooth Scroll para todos los enlaces
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href === '#' || href === '') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Log de inicialización
// ===================================
console.log('✅ Landing page inicializada correctamente');
console.log('📱 Navegación móvil: Activa');
console.log('🎨 Animaciones: Activas');
console.log('📝 Validación de formulario: Activa');
console.log('🔢 Contadores: Activos');
