# Emparejador de Ciudades

App para emparejar ciudades de juego según diferencia de edificios y población.

## Cómo subir a Vercel

### 1. Sube este proyecto a GitHub
- Crea un repositorio nuevo en github.com
- Sube todos estos archivos (arrastra la carpeta o usa Git)

### 2. Conecta con Vercel
- Entra a vercel.com y crea cuenta gratis con tu GitHub
- Click en "Add New Project"
- Selecciona este repositorio
- Click en "Deploy"

### 3. Agrega tu API Key de Anthropic
- En Vercel, ve a tu proyecto → Settings → Environment Variables
- Agrega una variable:
  - Name: `ANTHROPIC_API_KEY`
  - Value: `sk-ant-...` (tu key de console.anthropic.com)
- Click Save y luego Redeploy

### 4. Listo
Vercel te da un link público tipo `tu-proyecto.vercel.app` para compartir con todos.

## Estructura del proyecto
