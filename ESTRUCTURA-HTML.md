# Estructura HTML Detallada

## 📄 index.html - Esquema Completo

### 1. HEAD Section
```
- Meta charset UTF-8
- Meta viewport para responsive
- Meta description (SEO)
- Meta keywords (SEO)
- Title de la página
- Link a Google Fonts
- Link a Font Awesome (iconos)
- Link a styles.css
```

### 2. BODY Structure

#### 2.1 HEADER (Navegación)
```
<header>
  <nav>
    - Logo/Nombre del negocio
    - Menu de navegación:
      * Inicio
      * Servicios
      * Nosotros
      * Contacto
    - Botón CTA (Ej: "Solicitar Cotización")
    - Icono menú hamburguesa (móvil)
  </nav>
</header>
```

#### 2.2 HERO SECTION
```
<section id="hero">
  - Contenedor principal
    * Título principal (H1): "Soluciones Tecnológicas Profesionales"
    * Subtítulo: Descripción breve de servicios
    * Botón primario: "Ver Servicios"
    * Botón secundario: "Contactar"
  - Imagen de fondo o ilustración
</section>
```

#### 2.3 SERVICIOS SECTION
```
<section id="servicios">
  - Título de sección (H2): "Nuestros Servicios"
  - Subtítulo descriptivo
  
  - Contenedor de servicios (Grid/Flex)
    
    * Card 1: Desarrollo de Sistemas
      - Icono/Imagen
      - Título (H3)
      - Descripción
      - Lista de características:
        • Aplicaciones web personalizadas
        • Sistemas de gestión
        • E-commerce
        • APIs y integraciones
        • Bases de datos
      - Botón: "Más información"
    
    * Card 2: Reparación de Computadoras
      - Icono/Imagen
      - Título (H3)
      - Descripción
      - Lista de servicios:
        • Reparación de laptops
        • Reparación de PCs de escritorio
        • Diagnóstico gratuito
        • Mantenimiento preventivo
        • Actualización de hardware
        • Instalación de software
      - Botón: "Solicitar servicio"
</section>
```

#### 2.4 POR QUÉ ELEGIRNOS SECTION
```
<section id="ventajas">
  - Título (H2): "¿Por Qué Elegirnos?"
  
  - Grid de ventajas (4 columnas)
    * Ventaja 1:
      - Icono
      - Título: "Experiencia"
      - Descripción breve
    
    * Ventaja 2:
      - Icono
      - Título: "Calidad Garantizada"
      - Descripción breve
    
    * Ventaja 3:
      - Icono
      - Título: "Precios Competitivos"
      - Descripción breve
    
    * Ventaja 4:
      - Icono
      - Título: "Soporte 24/7"
      - Descripción breve
</section>
```

#### 2.5 ESTADÍSTICAS (Opcional)
```
<section id="estadisticas">
  - Contenedor con fondo de color
    * Contador 1: Años de experiencia
    * Contador 2: Clientes satisfechos
    * Contador 3: Proyectos completados
    * Contador 4: Tasa de satisfacción
</section>
```

#### 2.6 CONTACTO SECTION
```
<section id="contacto">
  - Título (H2): "Contáctanos"
  - Subtítulo
  
  - Contenedor en 2 columnas:
    
    * Columna 1: Formulario
      - Input: Nombre (required)
      - Input: Email (required, type="email")
      - Input: Teléfono (required, type="tel")
      - Select: Tipo de servicio
        • Desarrollo de sistemas
        • Reparación de computadoras
        • Consultoría
        • Otro
      - Textarea: Mensaje (required)
      - Botón: "Enviar mensaje"
      - Mensaje de éxito/error (oculto inicialmente)
    
    * Columna 2: Información de contacto
      - Dirección (con icono)
      - Teléfono (con icono)
      - Email (con icono)
      - Horario de atención
      - Redes sociales (iconos con enlaces)
</section>
```

#### 2.7 FOOTER
```
<footer>
  - Contenedor en 3 columnas:
    
    * Columna 1: Sobre nosotros
      - Logo/Nombre
      - Descripción breve
    
    * Columna 2: Enlaces rápidos
      - Inicio
      - Servicios
      - Contacto
      - Política de privacidad
    
    * Columna 3: Síguenos
      - Iconos de redes sociales
      - Newsletter (opcional)
  
  - Barra de copyright
    - Texto: "© 2026 [Tu Nombre]. Todos los derechos reservados."
</footer>
```

#### 2.8 SCRIPTS
```
- Script de Font Awesome (si no está en head)
- Script main.js (antes de cerrar body)
```

## 🏷️ Clases CSS Sugeridas

### Contenedores
- `.container` - Contenedor principal con max-width
- `.section` - Espaciado de secciones
- `.grid-2` - Grid de 2 columnas
- `.grid-3` - Grid de 3 columnas
- `.grid-4` - Grid de 4 columnas

### Componentes
- `.btn` - Botón base
- `.btn-primary` - Botón principal
- `.btn-secondary` - Botón secundario
- `.card` - Tarjeta de servicio
- `.card-icon` - Icono de tarjeta
- `.card-title` - Título de tarjeta
- `.card-description` - Descripción de tarjeta

### Navegación
- `.navbar` - Barra de navegación
- `.nav-menu` - Menú de navegación
- `.nav-link` - Enlaces del menú
- `.nav-toggle` - Botón hamburguesa

### Formulario
- `.form-group` - Grupo de input
- `.form-input` - Input de formulario
- `.form-textarea` - Textarea
- `.form-button` - Botón de formulario
- `.error-message` - Mensaje de error
- `.success-message` - Mensaje de éxito

### Utilidades
- `.text-center` - Texto centrado
- `.mb-1, .mb-2, .mb-3` - Margin bottom
- `.mt-1, .mt-2, .mt-3` - Margin top
- `.hidden` - Ocultar elemento

## 📱 IDs para Navegación

- `#hero` - Sección hero
- `#servicios` - Sección de servicios
- `#ventajas` - Sección de ventajas
- `#contacto` - Sección de contacto

Estos IDs permiten la navegación suave con JavaScript.

## ✅ Elementos Semánticos HTML5

Usar etiquetas semánticas para mejor SEO y accesibilidad:
- `<header>` - Encabezado
- `<nav>` - Navegación
- `<main>` - Contenido principal
- `<section>` - Secciones
- `<article>` - Contenido independiente
- `<aside>` - Contenido lateral
- `<footer>` - Pie de página
