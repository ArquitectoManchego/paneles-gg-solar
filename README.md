# GG Solar — Web App 3D, Proveedores, Catálogo PIM y Cotizador BOM (México)

Plataforma web integral para negocio de energía solar fotovoltaica en México construida con **Next.js 15**, **React Three Fiber (3D)**, **Tailwind CSS**, **Zustand**, **Recharts** y **jsPDF**.

## Módulos Incluidos

1. **Landing Page 3D Interactiva (`/`):**
   - Casa muestra arquitectónica en 3D con cámara orbitable, animación de flujo de energía en tiempo real, toggle **Día/Noche**, botón **Simular Apagón CFE** y hotspots interactivos.
   - 6 configuraciones solares reales de México: *Interconectado CFE (String)*, *Interconectado con Microinversores (MLPE)*, *Híbrido con Respaldo de Baterías LiFePO4*, *Aislado (Off-Grid)*, *Solo Respaldo de Baterías (Backup UPS)* y *Cero Exportación (Zero Export)*.
   - Simulador de Recibo CFE (Tarifas `1`–`1F`, `DAC` y `PDBT`) con irradiación HSP por ciudad de México y proyección de ahorro a 25 años.
2. **Portal Privado Administrativo (`/admin` — protegido con PIN):**
   - **Módulo de Proveedores Mayoristas México:** 10 distribuidores reales pre-cargados (Exel Solar, Krannich, BayWa r.e., SYSCOM, Amara NZero, Solarama, La Bodega Solar, DMSolar, CITSolar, Enertik) con CRUD completo.
   - **Módulo de Productos (PIM):** Catálogo pre-cargado con modelos reales disponibles en México (Jinko, LONGi, Canadian Solar, Trina, Growatt, Huawei, Fronius, Solis, Hoymiles, Enphase, Deye, Victron, Pylontech, BOS NOM-001-SEDE y mano de obra), precios USD/MXN con tipo de cambio global configurable, márgenes y exportación CSV.
   - **Cotizador Ingeniería BOM Pieza por Pieza:** Generador Auto-BOM inteligente, validaciones eléctricas (DC/AC ratio, compatibilidad inversor-batería, DTU, Smart Meter), especificaciones técnicas desplegables, vista interna de costos vs. vista cliente y exportación a **3 tipos de PDF** (Propuesta Detallada, Propuesta Ejecutiva, BOM Interno) + WhatsApp.

## Variables de Entorno Opcionales

- `NEXT_PUBLIC_ADMIN_PIN`: PIN de acceso para `/admin` (valor predeterminado: `2026`).
