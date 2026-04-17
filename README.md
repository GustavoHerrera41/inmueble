# 🏠 InmoPro Cloud - Gestión Inmobiliaria SQL

Sistema profesional de gestión de ventas e inventario inmobiliario, diseñado con una arquitectura **Cloud-Native** utilizando **Supabase** como motor de base de datos y autenticación.

## 🚀 Características
- **Acceso Multi-usuario**: Autenticación segura mediante Supabase Auth.
- **Inventario en Tiempo Real**: Sincronización instantánea de estados (Disponible/Vendido).
- **Mobile First**: Diseño moderno con estética *Glassmorphism* optimizado para dispositivos móviles.
- **Sin Dependencias Locales**: Todo el sistema reside en un único archivo HTML para facilitar el despliegue.

## 🛠️ Instalación y Configuración

Sigue estos pasos para poner el proyecto en marcha en tu propio entorno:

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/inmopro-cloud.git
cd inmopro-cloud
```

### 2. Configurar Supabase
1. Crea un proyecto en [Supabase](https://supabase.com/).
2. Ve al **SQL Editor** y ejecuta el script contenido en `SUPABASE_SETUP.sql`.
3. Obtén tu **URL de Proyecto** y **Anon Key** desde la configuración de API.
4. Edita el archivo `index.html` y reemplaza las constantes al inicio del script:
   ```javascript
   const SB_URL = 'TU_URL_AQUI';
   const SB_KEY = 'TU_KEY_AQUI';
   ```

### 3. Crear Usuarios
Ve a la sección **Authentication -> Users** en Supabase y crea las cuentas para tus vendedores (ej: `admin@inmo.com`).

### 4. Ejecutar
Simplemente abre `index.html` en tu navegador. 

## 🛡️ Seguridad
El sistema utiliza **Row Level Security (RLS)** en Postgres para asegurar que los datos estén protegidos. Asegúrate de configurar las políticas en el panel de Supabase si vas a utilizarlo en un entorno de producción real.

---
Desarrollado con ❤️ para la Gestión Inmobiliaria Moderna.
