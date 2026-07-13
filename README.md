# No Te Quedes Misio — MVP

PWA privada de finanzas personales con Supabase.

## Funciones incluidas

- Registro e inicio de sesión.
- Índice Misio.
- Diagnóstico financiero.
- Registro y priorización de deudas.
- Métodos avalancha y bola de nieve.
- Evaluador “¿Puedo comprar esto?”.
- Simulador de préstamos.
- Metas de ahorro.
- Organizador de gastos diarios.
- Instalación como PWA.
- Seguridad por usuario mediante Row Level Security.

## 1. Crear Supabase

1. Crea un proyecto en Supabase.
2. Abre **SQL Editor**.
3. Copia y ejecuta `supabase/schema.sql`.
4. Ve a **Authentication > URL Configuration**.
5. Agrega la URL local `http://localhost:5173` y posteriormente la URL de Netlify.
6. En **Project Settings > API**, copia:
   - Project URL.
   - Publishable/anon key.

## 2. Configurar el proyecto

```bash
npm install
cp .env.example .env
```

Edita `.env`:

```env
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_CLAVE_PUBLICA_ANON
```

## 3. Ejecutar localmente

```bash
npm run dev
```

## 4. Publicar en Netlify

Sube el proyecto a GitHub y conecta el repositorio con Netlify.

Configuración:

- Build command: `npm run build`
- Publish directory: `dist`

En Netlify agrega las variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

El archivo `netlify.toml` ya evita errores 404 al recargar la SPA.

## Modelo comercial recomendado

La tabla `profiles` contiene:

- `plan`: free, pro o premium.
- `access_active`: acceso activo o suspendido.

La integración de PayPal o Mercado Pago debe actualizar esos campos mediante un webhook seguro ejecutado en una función del servidor. Nunca actualices el plan directamente desde el navegador.

## Advertencia

La app ofrece herramientas educativas y cálculos orientativos. No constituye asesoría financiera, crediticia, tributaria ni de inversión.
