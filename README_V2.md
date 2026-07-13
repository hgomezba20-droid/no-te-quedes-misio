# No Te Quedes Misio 2.0

Versión responsiva con onboarding guiado, radiografía financiera y dashboard premium.

## Antes de publicar

1. En Supabase abre **SQL Editor**.
2. Ejecuta completo: `supabase/migration_v2.sql`.
3. Reemplaza en GitHub los archivos del proyecto con esta versión.
4. Netlify desplegará automáticamente.

## Cambios principales

- Onboarding de 8 pasos.
- País y moneda.
- Objetivo financiero y preocupación principal.
- Radiografía financiera.
- Dashboard responsivo renovado.
- Diseño móvil, tablet y escritorio.
- Mantiene autenticación, base de datos, deudas, gastos, metas y préstamos.

## Importante

No subas `.env` a GitHub. Las variables siguen configuradas en Netlify:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
