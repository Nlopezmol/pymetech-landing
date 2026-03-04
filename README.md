# Landing Page - Servicios Tecnológicos

## 🎯 Descripción

Landing page profesional para promocionar servicios de desarrollo de sistemas informáticos y reparación de computadoras. Diseño moderno, responsive y optimizado para conversión de visitantes en clientes potenciales.

**Desarrollador:** Nicolas Lopez

## ✨ Características

- ✅ Diseño responsive (móvil, tablet, desktop)
- ✅ Formulario de contacto con validación completa
- ✅ Backend Node.js + Express + MySQL
- ✅ API REST funcional
- ✅ Envío de emails automáticos
- ✅ Animaciones suaves y profesionales
- ✅ Navegación con scroll suave
- ✅ Menú hamburguesa para móviles
- ✅ Contadores animados
- ✅ Optimización SEO básica
- ✅ Sin dependencias de frameworks pesados
- ✅ Carga rápida y rendimiento optimizado

## 🛠️ Tecnologías

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos y diseño responsive
- **JavaScript (Vanilla)** - Interactividad y validación
- **Google Fonts** - Tipografía (Poppins, Open Sans)
- **Font Awesome 6.4.0** - Iconografía

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **MySQL** - Base de datos relacional
- **Nodemailer** - Envío de emails
- **dotenv** - Variables de entorno

## 📂 Estructura del Proyecto

```
landing-servicios/
├── landingpage/
│   ├── index.html              # Página principal
│   ├── css/
│   │   └── styles.css         # Estilos personalizados
│   ├── js/
│   │   └── main.js            # Funcionalidad JavaScript
│   ├── img/                   # Imágenes y recursos
│   ├── design/                # Diseños de referencia
│   │   └── design-demo.png
│   └── landingpage/
│       └── backend/           # Backend Node.js
│           ├── config/
│           │   └── database.js
│           ├── controllers/
│           │   └── contactoController.js
│           ├── middleware/
│           │   └── validation.js
│           ├── models/
│           │   └── Contacto.js
│           ├── routes/
│           │   └── contacto.js
│           ├── database/
│           │   └── schema.sql
│           ├── .env.example
│           ├── .gitignore
│           ├── package.json
│           ├── server.js
│           └── README.md
│
└── docs/                      # Documentación completa
    ├── DOCUMENTACION-TECNICA.md
    ├── DIAGRAMAS.md
    ├── MANUAL-USUARIO.md
    ├── GUIA-BACKEND.md
    ├── INSTALACION-BACKEND.md
    └── INSTALAR-MYSQL-WINDOWS.md
```

## 🚀 Inicio Rápido

### Frontend

1. Abre `landingpage/index.html` en tu navegador
2. O usa Live Server en VS Code

### Backend

```bash
# 1. Navegar a la carpeta backend
cd landingpage/landingpage/backend

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de MySQL

# 4. Crear base de datos (ejecutar en MySQL)
# Abrir MySQL Workbench y ejecutar: database/schema.sql

# 5. Iniciar servidor
npm run dev
```

El servidor estará en: `http://localhost:3000`

## 📋 Secciones del Sitio

1. **Header** - Navegación fija con menú responsive
2. **Hero** - Sección principal con CTAs
3. **Features** - 6 características clave del servicio
4. **About** - Información sobre la empresa
5. **Services** - Detalles de servicios (Desarrollo y Reparación)
6. **Stats** - Estadísticas con contadores animados
7. **Team** - Información del equipo (Nicolas Lopez)
8. **Contact** - Formulario de contacto con validación
9. **Footer** - Información y enlaces

## 🔌 API Endpoints

### Health Check
```
GET http://localhost:3000/api/health
```

### Crear Contacto
```
POST http://localhost:3000/api/contacto
Content-Type: application/json

{
  "nombre": "Nicolas Lopez",
  "email": "nicolas@example.com",
  "telefono": "+1234567890",
  "tipo_servicio": "desarrollo",
  "mensaje": "Necesito un sistema..."
}
```

### Obtener Contactos
```
GET http://localhost:3000/api/contacto?limite=50&offset=0
```

### Obtener Contacto por ID
```
GET http://localhost:3000/api/contacto/:id
```

### Actualizar Estado
```
PATCH http://localhost:3000/api/contacto/:id/estado
Content-Type: application/json

{
  "estado": "contactado"
}
```

## 🗄️ Base de Datos

### Tablas Creadas

- **contactos** - Almacena los leads del formulario
- **servicios** - Catálogo de servicios ofrecidos
- **estadisticas_contactos** - Vista con estadísticas

### Modelo de Contacto

```sql
CREATE TABLE contactos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    tipo_servicio ENUM('desarrollo', 'reparacion', 'consultoria', 'otro'),
    mensaje TEXT NOT NULL,
    estado ENUM('nuevo', 'contactado', 'proceso', 'convertido', 'descartado'),
    ip_origen VARCHAR(45),
    user_agent VARCHAR(255),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `landingpage/css/styles.css`:

```css
:root {
  --color-primary: #003366;      /* Azul principal */
  --color-secondary: #0066cc;    /* Azul secundario */
  --color-accent: #00aaff;       /* Color de acento */
}
```

### Cambiar Textos

Edita directamente en `landingpage/index.html`:
- "TechSolutions" → Tu nombre de empresa
- Información de contacto
- Descripciones de servicios

### Agregar Imágenes

Coloca tus imágenes en `landingpage/img/`:
- `nicolas-lopez.jpg` - Foto del equipo (300x300px)
- `team-working.jpg` - Imagen about (600x400px)
- `logo.png` - Logo personalizado (200x60px)

### Configurar Email

Edita `landingpage/landingpage/backend/.env`:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_password_app
EMAIL_FROM=contacto@techsolutions.com
```

Para Gmail, necesitas generar una "Contraseña de aplicación" en tu cuenta de Google.

## 📱 Responsive Design

El sitio se adapta automáticamente a:
- **Desktop**: 1024px y superior
- **Tablet**: 768px - 1023px
- **Móvil**: 320px - 767px

## 📚 Documentación Completa

### Documentación Técnica
- **[DOCUMENTACION-TECNICA.md](docs/DOCUMENTACION-TECNICA.md)** - Arquitectura, componentes, API, seguridad
- **[DIAGRAMAS.md](docs/DIAGRAMAS.md)** - Diagramas de flujo, arquitectura, ER, secuencia
- **[MANUAL-USUARIO.md](docs/MANUAL-USUARIO.md)** - Guía de uso y personalización

### Guías de Backend
- **[GUIA-BACKEND.md](docs/GUIA-BACKEND.md)** - Guía completa con 3 opciones de backend
- **[INSTALACION-BACKEND.md](docs/INSTALACION-BACKEND.md)** - Instrucciones paso a paso
- **[INSTALAR-MYSQL-WINDOWS.md](docs/INSTALAR-MYSQL-WINDOWS.md)** - Instalación de MySQL en Windows

### Guías de Desarrollo
- **[PLAN-PROYECTO.md](landingpage/PLAN-PROYECTO.md)** - Plan completo de desarrollo
- **[ESTRUCTURA-HTML.md](landingpage/ESTRUCTURA-HTML.md)** - Esquema HTML detallado
- **[GUIA-CSS.md](landingpage/GUIA-CSS.md)** - Guía completa de estilos
- **[GUIA-JAVASCRIPT.md](landingpage/GUIA-JAVASCRIPT.md)** - Código JavaScript explicado
- **[CONTENIDO-SUGERIDO.md](landingpage/CONTENIDO-SUGERIDO.md)** - Textos y contenido
- **[CHECKLIST-DESARROLLO.md](landingpage/CHECKLIST-DESARROLLO.md)** - Lista de verificación

## 🧪 Testing

### Probar el Backend

```bash
# Health check
curl http://localhost:3000/api/health

# Crear contacto
curl -X POST http://localhost:3000/api/contacto \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test User",
    "email": "test@example.com",
    "telefono": "+1234567890",
    "tipo_servicio": "desarrollo",
    "mensaje": "Mensaje de prueba"
  }'
```

### Verificar Base de Datos

```sql
USE landing_servicios;
SELECT * FROM contactos;
SELECT * FROM servicios;
SELECT * FROM estadisticas_contactos;
```

## 🌐 Despliegue

### Frontend
- **GitHub Pages** - Gratis, fácil
- **Netlify** - Gratis, con CI/CD
- **Vercel** - Gratis, rápido

### Backend
- **Heroku** - Fácil, con MySQL addon
- **Railway** - Moderno, con MySQL incluido
- **Render** - Gratis, con base de datos
- **VPS** - Control total (DigitalOcean, Linode)

### Base de Datos
- **PlanetScale** - MySQL serverless gratis
- **Railway** - MySQL incluido
- **AWS RDS** - Producción escalable

## 🔒 Seguridad

### Implementado
- ✅ Validación de datos en backend
- ✅ Sanitización de inputs
- ✅ CORS configurado
- ✅ Variables de entorno
- ✅ Prevención de XSS básica

### Recomendado para Producción
- ⚠️ Rate limiting
- ⚠️ Autenticación para endpoints admin
- ⚠️ HTTPS obligatorio
- ⚠️ CSRF protection
- ⚠️ Helmet.js para headers de seguridad
- ⚠️ Input sanitization avanzada

## 🐛 Solución de Problemas

### Backend no conecta a MySQL

**Error:** `ECONNREFUSED 127.0.0.1:3306`

**Soluciones:**
1. Verificar que MySQL esté corriendo
2. Si usas WSL, usar PowerShell en su lugar
3. Verificar credenciales en `.env`
4. Verificar puerto 3306 disponible

### Puerto 3000 en uso

```bash
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# O cambiar puerto en .env
PORT=3001
```

### Emails no se envían

- Verificar configuración en `.env`
- Para Gmail, usar "Contraseña de aplicación"
- El backend funciona sin email, solo no enviará notificaciones

### CORS Error

- Verificar `CORS_ORIGIN` en `.env`
- Debe coincidir con la URL del frontend
- Ejemplo: `http://localhost:5500` o `http://127.0.0.1:5500`

## 📊 Características del Backend

- ✅ API REST completa
- ✅ Validación de formularios
- ✅ Conexión a MySQL con pool
- ✅ Envío de emails HTML
- ✅ Manejo de errores robusto
- ✅ Logging de requests
- ✅ Sanitización de datos
- ✅ Paginación de resultados
- ✅ Estadísticas en tiempo real

## 📞 Servicios Incluidos

### 1. Desarrollo de Sistemas Informáticos
- Aplicaciones web personalizadas
- Sistemas de gestión empresarial (ERP, CRM)
- E-commerce y tiendas online
- APIs y servicios web
- Bases de datos optimizadas
- Integración de sistemas
- Mantenimiento y soporte

### 2. Reparación de Computadoras
- Reparación de laptops (todas las marcas)
- Reparación de PCs de escritorio
- Diagnóstico técnico gratuito
- Mantenimiento preventivo y correctivo
- Actualización de hardware (RAM, SSD, etc.)
- Instalación de sistemas operativos
- Eliminación de virus y malware
- Recuperación de datos
- Limpieza profunda de equipos

## 👤 Autor

**Nicolas Lopez**  
Desarrollador & Técnico Especializado

- LinkedIn: [tu-perfil](https://linkedin.com/in/tu-perfil)
- Twitter: [@tu-usuario](https://twitter.com/tu-usuario)
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: contacto@techsolutions.com

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🙏 Agradecimientos

- Font Awesome por los iconos
- Google Fonts por las tipografías
- Comunidad de desarrolladores web
- MySQL y Node.js communities

## ✅ Estado del Proyecto

- [x] Frontend completo y funcional
- [x] Backend implementado
- [x] Base de datos configurada
- [x] API REST funcional
- [x] Validación de formularios
- [x] Envío de emails
- [x] Documentación completa
- [ ] Panel de administración
- [ ] Autenticación de usuarios
- [ ] Rate limiting
- [ ] Testing automatizado
- [ ] Despliegue en producción

## 📈 Roadmap

### Fase 2 (Próximamente)
- [ ] Panel de administración web
- [ ] Sistema de autenticación
- [ ] Dashboard con estadísticas
- [ ] Exportar contactos a CSV/Excel
- [ ] Integración con CRM
- [ ] Chat en vivo
- [ ] Blog/Noticias

### Fase 3 (Futuro)
- [ ] Multi-idioma (ES/EN)
- [ ] PWA (Progressive Web App)
- [ ] Integración con redes sociales
- [ ] Sistema de cotización online
- [ ] Portfolio de proyectos
- [ ] Testimonios de clientes
- [ ] Sistema de tickets de soporte

---

**Versión:** 1.0.0  
**Última Actualización:** Febrero 2026  
**Estado:** ✅ Producción Ready

## 🚀 Inicio Rápido (Resumen)

```bash
# 1. Instalar MySQL y crear base de datos
# Ver: docs/INSTALAR-MYSQL-WINDOWS.md

# 2. Configurar backend
cd landingpage/landingpage/backend
npm install
cp .env.example .env
# Editar .env con tus credenciales

# 3. Iniciar backend
npm run dev

# 4. Abrir frontend
# Abrir landingpage/index.html en el navegador
```

¿Preguntas? Consulta la [documentación completa](docs/) o revisa las guías específicas.

---

**¡Éxito con tu proyecto!** 🎉

