# Guía de JavaScript

## 📜 Estructura del archivo main.js

### 1. CONFIGURACIÓN INICIAL

```javascript
// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar todas las funcionalidades
  initNavigation();
  initScrollEffects();
  initFormValidation();
  initAnimations();
});
```

### 2. NAVEGACIÓN MÓVIL

```javascript
function initNavigation() {
  // Elementos del DOM
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Toggle del menú hamburguesa
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Cambiar icono (hamburguesa <-> X)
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
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });
}
```

### 3. SCROLL SUAVE Y EFECTOS

```javascript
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
      if (href.startsWith('#')) {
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
```

### 4. ANIMACIONES AL SCROLL (Intersection Observer)

```javascript
function initAnimations() {
  // Elementos a animar
  const animatedElements = document.querySelectorAll('.card, .section-title, .section-subtitle');
  
  // Configurar el observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        // Dejar de observar una vez animado
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observar todos los elementos
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}
```

### 5. VALIDACIÓN DE FORMULARIO

```javascript
function initFormValidation() {
  const form = document.querySelector('.contact-form');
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
  const errorElement = formGroup.querySelector('.error-message') || createErrorElement();
  
  errorElement.textContent = message;
  input.classList.add('error');
  
  if (!formGroup.querySelector('.error-message')) {
    formGroup.appendChild(errorElement);
  }
}

// Crear elemento de error
function createErrorElement() {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  return errorDiv;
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
  }, 2000);
}

// Mostrar mensaje de éxito
function showSuccessMessage(form) {
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.textContent = '¡Mensaje enviado con éxito! Te contactaremos pronto.';
  
  form.appendChild(successDiv);
  
  // Remover mensaje después de 5 segundos
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}
```

### 6. CONTADORES ANIMADOS (Opcional)

```javascript
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  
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
```

### 7. MODAL (Opcional)

```javascript
function initModal() {
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('.modal-close');
  
  // Abrir modal
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  // Cerrar modal
  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      const modal = button.closest('.modal');
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Cerrar al hacer clic fuera del modal
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
  
  // Cerrar con tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });
}
```

## 🎯 Funcionalidades Principales

### Resumen de lo que hace cada función:

1. **initNavigation()** - Maneja el menú hamburguesa en móviles
2. **initScrollEffects()** - Scroll suave y cambio de estilo del header
3. **initAnimations()** - Anima elementos cuando aparecen en pantalla
4. **initFormValidation()** - Valida el formulario de contacto
5. **initCounters()** - Anima contadores numéricos (opcional)
6. **initModal()** - Maneja modales/popups (opcional)

## 📋 Orden de Implementación

1. Configuración inicial y DOMContentLoaded
2. Navegación móvil (menú hamburguesa)
3. Scroll suave entre secciones
4. Efectos al hacer scroll (header)
5. Validación de formulario
6. Animaciones al scroll (Intersection Observer)
7. Funcionalidades opcionales (contadores, modales)

## 🔧 Funciones Auxiliares

Las funciones auxiliares incluyen:
- `showError()` - Muestra mensajes de error
- `clearErrors()` - Limpia mensajes de error
- `isValidEmail()` - Valida formato de email
- `isValidPhone()` - Valida formato de teléfono
- `submitForm()` - Procesa el envío del formulario
- `showSuccessMessage()` - Muestra mensaje de éxito

## 💡 Tips de Implementación

1. Usa `console.log()` para debuggear
2. Prueba cada función individualmente
3. Asegúrate de que los IDs y clases coincidan con el HTML
4. Comenta el código para mejor comprensión
5. Maneja errores con try-catch cuando sea necesario
