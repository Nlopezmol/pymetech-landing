# Guía para Subir el Proyecto a GitHub

## Requisitos Previos

1. Tener Git instalado en tu computadora
   - Descarga desde: https://git-scm.com/downloads
   - Verifica la instalación: `git --version`

2. Tener una cuenta en GitHub
   - Crea una cuenta en: https://github.com

## Paso 1: Configurar Git (Solo la primera vez)

Abre PowerShell o Git Bash y configura tu identidad:

```bash
git config --global user.name "Nicolas Lopez"
git config --global user.email "nicolaslopezm001@gmail.com"
```

## Paso 2: Crear un Repositorio en GitHub

1. Ve a https://github.com
2. Haz clic en el botón **"New"** o **"+"** → **"New repository"**
3. Completa la información:
   - **Repository name**: `pymetech-landing`
   - **Description**: "Landing page para PymeTech - Soluciones Tecnológicas"
   - **Visibility**: Público o Privado (tu elección)
   - **NO marques** "Initialize this repository with a README"
4. Haz clic en **"Create repository"**

## Paso 3: Inicializar Git en tu Proyecto Local

Abre PowerShell en la carpeta del proyecto:

```bash
# Navega a la carpeta del proyecto
cd C:\Users\Nicolas\Workspace\projects\landing-servicios\landingpage

# Inicializa el repositorio Git
git init

# Agrega todos los archivos
git add .

# Crea el primer commit
git commit -m "Initial commit: PymeTech landing page"
```

## Paso 4: Conectar con GitHub y Subir

Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub:

```bash
# Agrega el repositorio remoto
git remote add origin https://github.com/TU-USUARIO/pymetech-landing.git

# Renombra la rama principal a 'main' (si es necesario)
git branch -M main

# Sube el código a GitHub
git push -u origin main
```

**Nota**: GitHub te pedirá autenticación. Usa tu usuario y contraseña, o mejor aún, un Personal Access Token.

## Paso 5: Crear un Personal Access Token (Recomendado)

Si GitHub te pide autenticación:

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Haz clic en **"Generate new token"** → **"Generate new token (classic)"**
3. Dale un nombre: "PymeTech Landing"
4. Selecciona el scope: **repo** (marca todas las opciones de repo)
5. Haz clic en **"Generate token"**
6. **COPIA EL TOKEN** (no podrás verlo de nuevo)
7. Usa este token como contraseña cuando Git te lo pida

## Paso 6: Verificar

1. Ve a tu repositorio en GitHub: `https://github.com/TU-USUARIO/pymetech-landing`
2. Deberías ver todos tus archivos

## Comandos Útiles para el Futuro

### Cuando hagas cambios:

```bash
# Ver el estado de los archivos
git status

# Agregar archivos modificados
git add .

# Crear un commit con un mensaje descriptivo
git commit -m "Descripción de los cambios"

# Subir los cambios a GitHub
git push
```

### Ver el historial:

```bash
git log --oneline
```

### Crear una rama nueva:

```bash
git checkout -b nombre-rama
```

## Estructura del Proyecto en GitHub

```
pymetech-landing/
├── .gitignore
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── img/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── ...
├── docs/
└── README.md
```

## Consejos

1. **Commits frecuentes**: Haz commits pequeños y frecuentes con mensajes descriptivos
2. **No subas archivos sensibles**: El `.gitignore` ya está configurado para evitar subir `.env` y `node_modules`
3. **README.md**: Ya tienes un README.md con la documentación del proyecto
4. **Branches**: Usa ramas para nuevas funcionalidades: `git checkout -b feature/nueva-funcionalidad`

## Solución de Problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/pymetech-landing.git
```

### Error: "failed to push some refs"
```bash
git pull origin main --rebase
git push origin main
```

### Olvidaste agregar algo al .gitignore
```bash
git rm -r --cached node_modules
git commit -m "Remove node_modules from tracking"
git push
```

## Recursos Adicionales

- Documentación oficial de Git: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

¡Listo! Tu proyecto ahora está en GitHub y puedes compartirlo con otros o acceder desde cualquier lugar.
