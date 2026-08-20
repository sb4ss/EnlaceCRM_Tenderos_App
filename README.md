# EnlaceCRM App - Documentacion Tecnica y Arquitectura

Aplicacion web progresiva (PWA) desarrollada con React, Vite, TypeScript y una arquitectura orientada a caracteristicas (Feature-Driven Design).

---

## 1. Arquitectura del Proyecto: Feature-Driven Design (FDD)

El codigo fuente se organiza bajo el patron Feature-Driven Design, separando las capacidades del sistema en modulos independientes de negocio dentro de `src/features/`. Los elementos transversales y globales residen en `src/core/`, y las primitivas de interfaz de usuario en `src/components/`.

### Estructura de Directorios

```text
src/
├── core/
│   ├── animations/
│   │   └── transitions.ts
│   ├── auth/
│   │   └── AuthContext.tsx
│   ├── components/
│   │   └── InitialLoader/
│   │       ├── InitialLoader.tsx
│   │       └── InitialLoader.css
│   ├── context/
│   │   └── CreditContext.tsx
│   ├── routes/
│   │   ├── AppRoutes.tsx
│   │   └── ProtectedRoute.tsx
│   ├── types/
│   │   └── finance.ts
│   └── utils/
│       └── formatters.ts
│
├── components/
│   └── ui/
│       ├── header/
│       │   ├── header.tsx
│       │   └── header.css
│       ├── input/
│       │   ├── InputLabel.tsx
│       │   └── InputLabel.css
│       └── spinner/
│           └── Spinner.tsx
│
├── features/
│   ├── auth/
│   │   └── pages/
│   │       ├── FirstLoginPage.tsx
│   │       ├── FirstLoginPage.css
│   │       ├── LoginPage.tsx
│   │       ├── LoginPage.css
│   │       ├── OTPPage.tsx
│   │       ├── OTPPage.css
│   │       └── RegisterPage.tsx
│   │
│   ├── dashboard/
│   │   ├── hooks/
│   │   │   └── usePullToRefresh.ts
│   │   └── pages/
│   │       ├── DashboardPage.tsx
│   │       └── DashboardPage.css
│   │
│   ├── invoices/
│   │   └── pages/
│   │       ├── AlpinaInvoicesPage.tsx
│   │       ├── AlpinaInvoicesPage.css
│   │       ├── SuccessPage.tsx
│   │       └── SuccessPage.css
│   │
│   ├── credit-payment/
│   │   └── pages/
│   │       ├── PayQuotaPage.tsx
│   │       └── PayQuotaPage.css
│   │
│   ├── corresponsales/
│   │   └── pages/
│   │       ├── CorresponsalesMapPage.tsx
│   │       └── CorresponsalesMapPage.css
│   │
│   ├── profile/
│   │   └── pages/
│   │       ├── UserProfilePage.tsx
│   │       └── UserProfilePage.css
│   │
│   └── help/
│       └── pages/
│           ├── HelpFAQPage.tsx
│           └── HelpFAQPage.css
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## 2. Descripcion de Capas

### A. Capa Global e Infraestructura (`src/core/`)

- **`core/auth/AuthContext.tsx`**: Administra la persistencia de sesion en `localStorage` bajo la clave `enlacecrm_session`, exponiendo el usuario activo (`AuthUser`), el estado `isAuthenticated` y las funciones `login` y `logout` mediante el hook `useAuth()`.
- **`core/context/CreditContext.tsx`**: Centraliza el estado financiero compartido entre modulos (`cupoDisponible`, `cupoUsado`, `cupoTotal`, `invoices`, `movements`, `carrierPhone`, `userPhone`). Se consume mediante el hook `useCreditData()`.
- **`core/routes/AppRoutes.tsx`**: Define el arbol de rutas de la aplicacion y las redirecciones de sesion.
- **`core/routes/ProtectedRoute.tsx`**: Componente de proteccion de rutas. Redirige a `/auth/first-login` si no hay sesion activa, o a `/dashboard` si el usuario autenticado intenta acceder a rutas de autenticacion.
- **`core/components/InitialLoader/`**: Componente de carga inicial con animacion de transicion.
- **`core/types/finance.ts`**: Declaracion de tipos TypeScript para modelos de datos (`Invoice`, `Movement`).
- **`core/utils/formatters.ts`**: Funciones de formateo numerico y de moneda (`formatPesos`).
- **`core/animations/transitions.ts`**: Definicion de variantes de animacion para `motion/react`.

### B. Primitivas de Interfaz (`src/components/ui/`)

Componentes visuales genericos sin logica de negocio:
- **`ui/header/`**: Barra superior de navegacion.
- **`ui/input/`**: Campos de texto estandarizados con etiqueta.
- **`ui/spinner/`**: Indicador visual de carga.

### C. Modulos de Negocio (`src/features/`)

Cada modulo encapsula su propia logica de presentacion, interaccion y estilos:

1. **`features/auth/`**:
   - `FirstLoginPage`: Pantalla de bienvenida y opciones de acceso.
   - `LoginPage`: Formulario de identificacion y solicitud de codigo OTP.
   - `OTPPage`: Validacion de codigo numerico de 4 digitos y autorizacion de sesion.
   - `RegisterPage`: Formulario de registro para nuevos comercios.

2. **`features/dashboard/`**:
   - `DashboardPage`: Vista principal de resumen con tarjetas de balance de cupo, facturas proximas, historial de movimientos y navegacion por pestanas.
   - `usePullToRefresh.ts`: Hook para gestion de eventos tactiles y recarga de datos.

3. **`features/invoices/`**:
   - `AlpinaInvoicesPage`: Listado, seleccion y procesamiento de pagos de facturas a proveedores contra el cupo disponible.
   - `SuccessPage`: Comprobante de transaccion exitosa y edicion del numero telefonico del transportista.

4. **`features/credit-payment/`**:
   - `PayQuotaPage`: Consulta de saldo adeudado y redireccion a la pasarela digital PSE.

5. **`features/corresponsales/`**:
   - `CorresponsalesMapPage`: Integracion de mapa con Leaflet para localizacion de puntos de recaudo fisicos (Efecty y Banco W).

6. **`features/profile/`**:
   - `UserProfilePage`: Informacion general del tendero, actualizacion de telefono de contacto y cierre de sesion.

7. **`features/help/`**:
   - `HelpFAQPage`: Preguntas frecuentes organizadas por categorias y enlace de soporte directo.

---

## 3. Convenciones y Reglas del Proyecto

- **Modularidad**: Cada pantalla pertenece a su propia feature con sus estilos `.css` asociados. No se deben importar hojas de estilo entre features distintas.
- **Estilos globales**: Las variables de diseno (`:root`), resets y clases estructurales del contenedor movil (`.mobile-app-wrapper`, `.mobile-app-container`, `.flow-*`) se definen en `src/index.css`.
- **Tipado estricto**: Todas las entidades de datos y propiedades de componentes deben contar con interfaces TypeScript explicitas.
- **Estado compartido**: El estado financiero transversal debe gestionarse a traves de `CreditContext` y consumirse mediante `useCreditData()`.
