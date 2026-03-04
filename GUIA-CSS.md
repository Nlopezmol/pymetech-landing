# Guía de Estilos CSS

## 🎨 Estructura del archivo styles.css

### 1. VARIABLES CSS (Custom Properties)

```css
:root {
  /* Colores principales */
  --color-primary: #2563eb;      /* Azul profesional */
  --color-secondary: #f97316;    /* Naranja energético */
  --color-accent: #10b981;       /* Verde éxito */
  --color-dark: #1f2937;         /* Texto oscuro */
  --color-light: #f3f4f6;        /* Fondo claro */
  --color-white: #ffffff;
  
  /* Gradientes */
  --gradient-primary: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  --gradient-hero: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5));
  
  /* Tipografía */
  --font-heading: 'Poppins', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  
  /* Tamaños de fuente */
  --fs-xl: 3rem;      /* 48px */
  --fs-lg: 2rem;      /* 32px */
  --fs-md: 1.5rem;    /* 24px */
  --fs-base: 1rem;    /* 16px */
  --fs-sm: 0.875rem;  /* 14px */
  
  /* Espaciados */
  --spacing-xs: 0.5rem;   /* 8px */
  --spacing-sm: 1rem;     /* 16px */
  --spacing-md: 2rem;     /* 32px */
  --spacing-lg: 4rem;     /* 64px */
  --spacing-xl: 6rem;     /* 96px */
  
  /* Sombras */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.12);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 25px rgba(0,0,0,0.15);
  
  /* Bordes */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  
  /* Transiciones */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
}
```

### 2. RESET Y BASE

```css
/* Reset básico */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  color: var(--color-dark);
  line-height: 1.6;
  overflow-x: hidden;
}

/* Tipografía base */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--spacing-sm);
}

h1 { font-size: var(--fs-xl); }
h2 { font-size: var(--fs-lg); }
h3 { font-size: var(--fs-md); }

p {
  margin-bottom: var(--spacing-sm);
}

a {
  text-decoration: none;
  color: inherit;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

ul {
  list-style: none;
}
```

### 3. UTILIDADES Y CONTENEDORES

```css
/* Contenedor principal */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-sm);
}

/* Secciones */
.section {
  padding: var(--spacing-xl) 0;
}

.section-title {
  text-align: center;
  margin-bottom: var(--spacing-md);
  color: var(--color-dark);
}

.section-subtitle {
  text-align: center;
  color: #6b7280;
  margin-bottom: var(--spacing-lg);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

/* Grids */
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-md);
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-md);
}

/* Utilidades de texto */
.text-center { text-align: center; }
.text-primary { color: var(--color-primary); }
.text-secondary { color: var(--color-secondary); }

/* Espaciados */
.mb-1 { margin-bottom: var(--spacing-xs); }
.mb-2 { margin-bottom: var(--spacing-sm); }
.mb-3 { margin-bottom: var(--spacing-md); }
.mt-1 { margin-top: var(--spacing-xs); }
.mt-2 { margin-top: var(--spacing-sm); }
.mt-3 { margin-top: var(--spacing-md); }

.hidden { display: none; }
```

### 4. HEADER Y NAVEGACIÓN

```css
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: var(--color-white);
  box-shadow: var(--shadow-sm);
  z-index: 1000;
  transition: var(--transition-normal);
}

.header.scrolled {
  box-shadow: var(--shadow-md);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) 0;
}

.logo {
  font-size: var(--fs-md);
  font-weight: 700;
  color: var(--color-primary);
}

.nav-menu {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
}

.nav-link {
  color: var(--color-dark);
  font-weight: 500;
  transition: var(--transition-fast);
  padding: 0.5rem 1rem;
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--color-dark);
}
```

### 5. BOTONES

```css
.btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  border-radius: var(--radius-md);
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  border: none;
  transition: var(--transition-normal);
  font-family: var(--font-body);
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-white);
}

.btn-primary:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
}

.btn-secondary:hover {
  background: var(--color-primary);
  color: var(--color-white);
}

.btn-large {
  padding: 1rem 2.5rem;
  font-size: var(--fs-md);
}
```

### 6. HERO SECTION

```css
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: var(--gradient-primary);
  color: var(--color-white);
  position: relative;
  padding-top: 80px; /* Altura del header */
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('../img/hero-bg.jpg') center/cover;
  opacity: 0.2;
  z-index: 0;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
}

.hero-title {
  font-size: var(--fs-xl);
  margin-bottom: var(--spacing-sm);
  animation: fadeInUp 1s ease;
}

.hero-subtitle {
  font-size: var(--fs-md);
  margin-bottom: var(--spacing-md);
  opacity: 0.9;
  animation: fadeInUp 1s ease 0.2s backwards;
}

.hero-buttons {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  animation: fadeInUp 1s ease 0.4s backwards;
}
```

### 7. CARDS DE SERVICIOS

```css
.card {
  background: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  box-shadow: var(--shadow-md);
  transition: var(--transition-normal);
  text-align: center;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-lg);
}

.card-icon {
  font-size: 3rem;
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.card-title {
  color: var(--color-dark);
  margin-bottom: var(--spacing-sm);
}

.card-description {
  color: #6b7280;
  margin-bottom: var(--spacing-sm);
}

.card-list {
  text-align: left;
  margin-bottom: var(--spacing-md);
}

.card-list li {
  padding: 0.5rem 0;
  color: #6b7280;
}

.card-list li::before {
  content: '✓';
  color: var(--color-accent);
  font-weight: bold;
  margin-right: 0.5rem;
}
```

### 8. FORMULARIO

```css
.form-group {
  margin-bottom: var(--spacing-sm);
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--color-dark);
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: var(--fs-base);
  transition: var(--transition-fast);
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.form-button {
  width: 100%;
}

.error-message {
  color: #ef4444;
  font-size: var(--fs-sm);
  margin-top: 0.25rem;
}

.success-message {
  background: #d1fae5;
  color: #065f46;
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  margin-top: var(--spacing-sm);
}
```

### 9. FOOTER

```css
.footer {
  background: var(--color-dark);
  color: var(--color-white);
  padding: var(--spacing-lg) 0 var(--spacing-sm);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.footer-section h3 {
  margin-bottom: var(--spacing-sm);
  color: var(--color-white);
}

.footer-link {
  display: block;
  padding: 0.25rem 0;
  color: #9ca3af;
  transition: var(--transition-fast);
}

.footer-link:hover {
  color: var(--color-primary);
}

.social-icons {
  display: flex;
  gap: var(--spacing-sm);
}

.social-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
  transition: var(--transition-fast);
}

.social-icon:hover {
  background: var(--color-primary);
  transform: translateY(-3px);
}

.footer-bottom {
  text-align: center;
  padding-top: var(--spacing-sm);
  border-top: 1px solid rgba(255,255,255,0.1);
  color: #9ca3af;
}
```

### 10. ANIMACIONES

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

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.fade-in {
  animation: fadeIn 1s ease;
}

.fade-in-up {
  animation: fadeInUp 1s ease;
}
```

### 11. RESPONSIVE (Media Queries)

```css
/* Tablet (768px y menos) */
@media (max-width: 768px) {
  :root {
    --fs-xl: 2rem;
    --fs-lg: 1.5rem;
    --fs-md: 1.25rem;
  }
  
  .grid-2,
  .grid-3,
  .grid-4 {
    grid-template-columns: 1fr;
  }
  
  .nav-menu {
    position: fixed;
    top: 70px;
    left: -100%;
    width: 100%;
    height: calc(100vh - 70px);
    background: var(--color-white);
    flex-direction: column;
    padding: var(--spacing-md);
    transition: var(--transition-normal);
    box-shadow: var(--shadow-lg);
  }
  
  .nav-menu.active {
    left: 0;
  }
  
  .nav-toggle {
    display: block;
  }
  
  .hero-buttons {
    flex-direction: column;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
}

/* Móvil (480px y menos) */
@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }
  
  .section {
    padding: var(--spacing-md) 0;
  }
  
  .btn {
    width: 100%;
  }
}
```

## 🎯 Orden de Implementación CSS

1. Variables y reset
2. Utilidades y contenedores
3. Header y navegación
4. Hero section
5. Secciones de contenido
6. Cards y componentes
7. Formulario
8. Footer
9. Animaciones
10. Media queries (responsive)
