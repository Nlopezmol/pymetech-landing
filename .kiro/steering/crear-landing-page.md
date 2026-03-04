---
name: Crear Landing Page de Servicios
description: Guía para crear una landing page completa de servicios tecnológicos con HTML, CSS y JavaScript
inclusion: manual
keywords: landing, página, servicios, html, css, javascript, crear, generar
---

# Guía del Agente: Crear Landing Page de Servicios

## 🎯 Objetivo
Crear una landing page profesional y completa para servicios de desarrollo de sistemas informáticos y reparación de computadoras, usando HTML, CSS y JavaScript vanilla.

## 📋 Contexto del Proyecto

El usuario necesita una landing page que incluya:
- **Servicio 1:** Desarrollo de sistemas informáticos
- **Servicio 2:** Reparación de laptops y computadoras de escritorio
- **Tecnologías:** HTML5, CSS3, JavaScript (vanilla, sin frameworks)
- **Características:** Responsive, formulario de contacto, animaciones

## 🗂️ Estructura de Archivos a Crear

```
landing-servicios/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── img/
│   └── .gitkeep
└── README.md (ya existe)
```

## 📝 Instrucciones de Implementación

### PASO 1: Crear Estructura de Carpetas

Crear las carpetas necesarias:
- `css/`
- `js/`
- `img/`

### PASO 2: Crear index.html

Crear el archivo `index.html` con la siguiente estructura completa:

**Elementos obligatorios:**

1. **HEAD Section:**
   - Meta charset UTF-8
   - Meta viewport
   - Meta description para SEO
   - Title: "Soluciones Tecnológicas Profesionales | Desarrollo y Reparación"
   - Link a Google Fonts (Poppins para títulos, Open Sans para texto)
   - Link a Font Awesome CDN: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`
   - Link a `css/styles.css`

2. **BODY Structure:**

   **a) Header (Fixed):**
   - Nav con clase `.navbar` dentro de `.container`
   - Logo/nombre con clase `.logo`
   - Menu `.nav-menu` con enlaces a: #hero, #servicios, #contacto
   - Botón hamburguesa `.nav-toggle` con icono Font Awesome `fa-bars`
   - Botón CTA "Contactar"

   **b) Hero Section (`#hero`):**
   - Título H1: "Soluciones Tecnológicas Profesionales"
   - Subtítulo: "Desarrollo de sistemas informáticos a medida y reparación experta de computadoras"
   - Dos botones: "Ver Servicios" (link a #servicios) y "Contactar" (link a #contacto)

   **c) Servicios Section (`#servicios`):**
   - Título H2: "Nuestros Servicios"
   - Subtítulo descriptivo
   - Grid con 2 cards:
     
     **Card 1 - Desarrollo:**
     - Icono: `<i class="fas fa-code"></i>`
     - Título H3: "Desarrollo de Sistemas Informáticos"
     - Descripción breve
     - Lista con items:
       * Aplicaciones web personalizadas
       * Sistemas de gestión empresarial
       * E-commerce
       * APIs y integraciones
       * Bases de datos
     - Botón "Más información"
     
     **Card 2 - Reparación:**
     - Icono: `<i class="fas fa-laptop-medical"></i>`
     - Título H3: "Reparación de Computadoras"
     - Descripción breve
     - Lista con items:
       * Reparación de laptops
       * Reparación de PCs de escritorio
       * Diagnóstico gratuito
       * Mantenimiento preventivo
       * Actualización de hardware
       * Instalación de software
     - Botón "Solicitar servicio"

   **d) Ventajas Section (`#ventajas`):**
   - Título H2: "¿Por Qué Elegirnos?"
   - Grid de 4 cards con:
     * Experiencia (icono: `fa-award`)
     * Calidad (icono: `fa-check-circle`)
     * Precios (icono: `fa-dollar-sign`)
     * Soporte (icono: `fa-headset`)

   **e) Contacto Section (`#contacto`):**
   - Título H2: "Contáctanos"
   - Dos columnas:
     
     **Columna 1 - Formulario:**
     - Form con clase `.contact-form`
     - Input nombre (id="name", required)
     - Input email (id="email", type="email", required)
     - Input teléfono (id="phone", type="tel", required)
     - Select servicio (id="service", required) con opciones:
       * Desarrollo de sistemas
       * Reparación de computadoras
       * Consultoría
       * Otro
     - Textarea mensaje (id="message", required)
     - Botón submit "Enviar mensaje"
     
     **Columna 2 - Info de contacto:**
     - Dirección con icono
     - Teléfono con icono
     - Email con icono
     - Horario de atención

   **f) Footer:**
   - 3 columnas:
     * Sobre nosotros
     * Enlaces rápidos
     * Redes sociales (iconos de Facebook, Instagram, Twitter, LinkedIn)
   - Copyright: "© 2026 [Nombre]. Todos los derechos reservados."

3. **Scripts:**
   - Script de `js/main.js` antes de cerrar `</body>`

### PASO 3: Crear css/styles.css

Crear el archivo `css/styles.css` con:

**1. Variables CSS:**
```css
:root {
  --color-primary: #2563eb;
  --color-secondary: #f97316;
  --color-accent: #10b981;
  --color-dark: #1f2937;
  --color-light: #f3f4f6;
  --color-white: #ffffff;
  --font-heading: 'Poppins', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 6rem;
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 25px rgba(0,0,0,0.15);
  --radius-md: 8px;
  --radius-lg: 16px;
  --transition: 0.3s ease;
}
```

**2. Reset y Base:**
- Reset de margin, padding, box-sizing
- html con scroll-behavior: smooth
- body con font-family, color, line-height
- Estilos de h1-h6, p, a, img, ul

**3. Utilidades:**
- .container (max-width: 1200px, margin: 0 auto, padding)
- .section (padding vertical)
- .grid-2, .grid-3, .grid-4 (display: grid)
- .text-center, .hidden

**4. Header:**
- .header (position: fixed, top: 0, width: 100%, z-index: 1000, background: white, box-shadow)
- .navbar (display: flex, justify-content: space-between)
- .logo (font-size grande, color primary, font-weight: 700)
- .nav-menu (display: flex, gap)
- .nav-link (hover con color primary)
- .nav-toggle (display: none en desktop)

**5. Botones:**
- .btn (padding, border-radius, font-weight: 600, cursor: pointer, transition)
- .btn-primary (background primary, color white, hover con transform y shadow)
- .btn-secondary (border, transparent background, hover con background)

**6. Hero:**
- .hero (min-height: 100vh, display: flex, align-items: center, background: gradient primary, color: white, text-align: center)
- Animación fadeInUp para título y subtítulo

**7. Cards:**
- .card (background: white, border-radius, padding, box-shadow, transition)
- .card:hover (transform: translateY(-10px), shadow más grande)
- .card-icon (font-size: 3rem, color: primary)
- .card-list con checkmarks (::before con '✓')

**8. Formulario:**
- .form-group (margin-bottom)
- .form-input, .form-textarea, .form-select (width: 100%, padding, border, border-radius, transition)
- Focus states con border-color primary y box-shadow
- .error-message (color: red, font-size pequeño)
- .success-message (background: verde claro, color: verde oscuro, padding, border-radius)

**9. Footer:**
- .footer (background: dark, color: white, padding)
- .footer-content (grid de 3 columnas)
- .social-icons (display: flex, gap)
- .social-icon (width: 40px, height: 40px, border-radius: 50%, background: rgba blanco, hover con transform)

**10. Animaciones:**
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**11. Responsive (Media Queries):**

```css
@media (max-width: 768px) {
  /* Grids a 1 columna */
  .grid-2, .grid-3, .grid-4 {
    grid-template-columns: 1fr;
  }
  
  /* Menú móvil */
  .nav-menu {
    position: fixed;
    top: 70px;
    left: -100%;
    width: 100%;
    height: calc(100vh - 70px);
    background: white;
    flex-direction: column;
    padding: 2rem;
    transition: 0.3s;
  }
  
  .nav-menu.active {
    left: 0;
  }
  
  .nav-toggle {
    display: block;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }
  
  .btn {
    width: 100%;
  }
}
```

### PASO 4: Crear js/main.js

Crear el archivo `js/main.js` con:

**1. Inicialización:**
```javascript
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initScrollEffects();
  initFormValidation();
  initAnimations();
});
```

**2. Navegación (initNavigation):**
- Seleccionar .nav-toggle, .nav-menu, .nav-link
- Event listener en nav-toggle para toggle clase 'active' en nav-menu
- Cambiar icono de fa-bars a fa-times
- Cerrar menú al hacer clic en nav-link

**3. Scroll Effects (initScrollEffects):**
- Event listener en window scroll
- Agregar clase 'scrolled' al header cuando scrollY > 100
- Scroll suave a secciones al hacer clic en nav-links (preventDefault, scrollTo con behavior: smooth)

**4. Animaciones (initAnimations):**
- Usar Intersection Observer
- Observar elementos .card, .section-title
- Agregar clase 'fade-in-up' cuando isIntersecting

**5. Validación de Formulario (initFormValidation):**
- Seleccionar formulario y todos los inputs
- Event listener en submit (preventDefault)
- Validar cada campo:
  * Nombre: no vacío, mínimo 3 caracteres
  * Email: no vacío, formato válido (regex)
  * Teléfono: no vacío, formato válido
  * Servicio: no vacío
  * Mensaje: no vacío, mínimo 10 caracteres
- Funciones auxiliares:
  * showError(input, message) - mostrar mensaje de error
  * clearErrors() - limpiar todos los errores
  * isValidEmail(email) - validar con regex
  * isValidPhone(phone) - validar con regex
  * submitForm(form) - simular envío, mostrar mensaje de éxito, resetear form

**Regex sugeridos:**
- Email: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Teléfono: `/^[\d\s\-\+\(\)]{8,}$/`

### PASO 5: Crear img/.gitkeep

Crear archivo vacío `.gitkeep` en la carpeta `img/` para mantener la carpeta en git.

## ✅ Criterios de Éxito

La landing page debe:
1. ✓ Tener estructura HTML5 semántica completa
2. ✓ Ser completamente responsive (móvil, tablet, desktop)
3. ✓ Incluir navegación funcional con menú hamburguesa en móvil
4. ✓ Tener scroll suave entre secciones
5. ✓ Mostrar 2 servicios claramente diferenciados
6. ✓ Incluir formulario de contacto con validación completa
7. ✓ Tener animaciones suaves (fadeInUp, hover effects)
8. ✓ Usar paleta de colores profesional (azul primary, naranja secondary)
9. ✓ Incluir iconos de Font Awesome
10. ✓ Tener footer con información y redes sociales
11. ✓ Funcionar sin errores en consola
12. ✓ Ser accesible (labels, alt text, contraste)

## 🎨 Personalización

Después de crear los archivos base, el usuario puede personalizar:
- Textos y contenido (usar CONTENIDO-SUGERIDO.md como referencia)
- Colores en variables CSS
- Imágenes en carpeta img/
- Información de contacto real
- Enlaces de redes sociales

## 📚 Archivos de Referencia

El proyecto incluye documentación detallada:
- `ESTRUCTURA-HTML.md` - Esquema completo del HTML
- `GUIA-CSS.md` - Guía detallada de estilos
- `GUIA-JAVASCRIPT.md` - Código JavaScript completo
- `CONTENIDO-SUGERIDO.md` - Textos y contenido
- `CHECKLIST-DESARROLLO.md` - Lista de verificación

## 🚀 Orden de Ejecución

1. Crear carpetas (css, js, img)
2. Crear index.html completo
3. Crear css/styles.css completo
4. Crear js/main.js completo
5. Crear img/.gitkeep
6. Verificar que no haya errores
7. Informar al usuario que puede abrir index.html en el navegador

## ⚠️ Notas Importantes

- NO usar frameworks o librerías externas (excepto Font Awesome para iconos)
- Usar JavaScript vanilla puro
- Asegurar que el código sea limpio y bien comentado
- Incluir comentarios en secciones importantes
- Verificar que todas las clases CSS coincidan con el HTML
- Asegurar que todos los IDs para navegación estén presentes
- El formulario debe simular envío (console.log) ya que no hay backend

## 💡 Tips de Implementación

- Usar variables CSS para facilitar personalización
- Mantener código modular y organizado
- Comentar secciones importantes
- Usar nombres de clases descriptivos
- Asegurar accesibilidad (aria-labels si es necesario)
- Probar responsive con diferentes tamaños
- Verificar que no haya errores en consola del navegador

## 🎯 Resultado Final

Al completar esta guía, el usuario tendrá:
- Una landing page profesional y funcional
- Código limpio y bien estructurado
- Diseño responsive que funciona en todos los dispositivos
- Formulario de contacto con validación
- Animaciones y efectos visuales atractivos
- Base sólida para personalizar y expandir
