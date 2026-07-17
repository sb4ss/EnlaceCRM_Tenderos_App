# EnlaceCRM App - Documentación y Arquitectura

Aplicación web (PWA) construida con React, Vite, TypeScript, `motion/react` y una arquitectura modular, orientada a características de negocio.

---

## Arquitectura del Proyecto: Feature-Driven Design

Para asegurar una alta escalabilidad y fácil mantenimiento, la aplicación utiliza una **Arquitectura Orientada a Características (Feature-Driven Architecture)** dividiendo el código en módulos basados en las funciones que hacen dentro de la aplicación, manteniendo los componentes, lógicas y estilos auto-contenidos.

###  Estructura Principal
```text
src/
├── core/                  # El "Cerebro" Global (Enrutamiento, Contextos Globales)
├── components/            # Los "Ladrillos" Básicos (UI Primitives reutilizables)
├── features/              # Los módulos funcionales de la aplicación
│   ├── auth/              # Autenticación, Registro y OTP
│   ├── dashboard/         # Panel principal de usuarios y finanzas
│   └── loader/            # Splash screen inicial
├── App.tsx                # Coordinador Principal de Vistas
├── main.tsx               # Punto de entrada de React 
└── index.css              # Estilos globales y variables de marca
```

---

## Explicación Detallada de Archivos `.tsx`

### 1. Archivos de Inicialización (`/src`)
- **`main.tsx`**: Es el archivo principal ejecutado por el navegador. Monta la aplicación React en el DOM (`<div id="root">`), inicializa el `BrowserRouter` y carga el componente `<App />`.
- **`App.tsx`**: Es el coordinador central. Contiene el estado de la pantalla de carga inicial (`isLoading`). Muestra el `InitialLoader` al abrir la app, y luego de 500ms, monta las rutas de la app a través del componente `<AppRoutes />`.

### 2. Capa Global: `core/`
- **`core/auth/AuthContext.tsx`**: Es el **Contexto de Autenticación**. Almacena a nivel global el estado del usuario (`user`) y si está autenticado (`isAuthenticated`). Provee funciones globales como `login(user)` y `logout()`. Todos los demás componentes de la app pueden saber quién es el usuario importando el hook `useAuth()`.
- **`core/routes/AppRoutes.tsx`**: Define todas las URLs de la aplicación usando `react-router-dom` (ej: `/login`, `/dashboard`). Asigna cada ruta a un componente (Página) específico.
- **`core/routes/ProtectedRoute.tsx`**: Funciona como un guardián de rutas. Verifica si el usuario en `AuthContext` está autenticado. Si no lo está, lo redirige al flujo de login. Si sí lo está, permite cargar el contenido hijo protegido.

### 3. Componentes Compartidos: `components/`
- **`components/ui/header/header.tsx`**: Un componente reutilizable para la barra de navegación superior.
- **`components/ui/input/InputLabel.tsx`**: Componente estándar de inputs de formulario.
- **`components/ui/spinner/Spinner.tsx`**: Un indicador de carga genérico.

### 4. Módulo: Autenticación (`features/auth/`)
Agrupa toda la lógica y vistas previas a tener una sesión iniciada.
- **`pages/FirstLoginPage.tsx`**: Es la pantalla de "Aterrizaje" (Landing/Onboarding). Muestra opciones iniciales como "Ingresar" o "Solicitar crédito".
- **`pages/LoginPage.tsx`**: Formulario inicial para iniciar sesión, donde el tendero ingresa su número de identificación o celular para recibir un OTP.
- **`pages/OTPPage.tsx`**: Pantalla de "One Time Password" (Código de seguridad). Tiene una cuenta regresiva y campos para introducir el código de 4 dígitos. Al validarlo exitosamente, ejecuta la función `login()` del `AuthContext`, lo que autoriza al usuario a entrar al Dashboard.
- **`pages/RegisterPage.tsx`**: Pantalla de afiliación para tenderos o comercios nuevos.

### 5. Módulo: Panel Principal (`features/dashboard/`)
Contiene todas las pantallas y lógicas de la aplicación interna para los clientes autenticados.
- **`context/DashboardContext.tsx`**: Es un **Contexto Específico del Dashboard**. Se encarga de manejar estados financieros como el `cupoTotal`, `cupoUsado`, `cupoDisponible`, la lista de `facturas` de Alpina y el historial de `movements` (movimientos). Centraliza la lógica para pagar facturas usando el crédito sin tener que pasar propiedades de página en página (prop drilling).
- **`pages/DashboardPage.tsx`**: Es el centro de operaciones. Muestra la tarjeta con el resumen del crédito disponible, el carrusel de las facturas recientes, y el menú de navegación inferior (Bottom Tabs).
- **`pages/AlpinaInvoicesPage.tsx`**: Listado detallado de todas las facturas de Alpina listas para pagar.
- **`pages/CorresponsalesMapPage.tsx`**: Implementa un mapa interactivo (mediante `Leaflet`) para buscar puntos físicos o "Corresponsales" cerca al usuario para pagar su deuda en efectivo.
- **`pages/PayQuotaPage.tsx`**: Pantalla encargada del flujo para pagar el crédito adeudado. Se conecta hipotéticamente a PSE (simula redreccionar al portal de pago).
- **`pages/SuccessPage.tsx`**: Pantalla mostrada después de realizar un pago exitoso usando el crédito (ej. facturas pagadas a Alpina). Permite confirmar y editar el número de teléfono del transportista que recibe el comprobante.
- **`pages/UserProfilePage.tsx`**: Pantalla de Mi Perfil, que muestra información personal del usuario, configuraciones, límites financieros y permite "Cerrar sesión" llamando a `logout()`.
- **`hooks/usePullToRefresh.ts`**: Lógica personalizada (Hook) para detectar cuando el usuario arrastra la pantalla hacia abajo en su celular (gesto táctil) para refrescar/recargar los datos (como en apps nativas).

---

## Estilos y Animaciones
- **Archivos CSS Clásicos**: Por velocidad y reducción de dependencias de compilación (como Tailwind), se utiliza Vanilla CSS modularizado en cada carpeta de Feature (Ej: `DashboardPage.css`).
- **Archivo Global `index.css`**: Aloja las variables de CSS en el `:root`, como colores, tipografías y bordes. Aquí forzamos los colores de la marca para que **no varíen** si el sistema está en modo claro u oscuro.
- **`motion/react`**: Librería que usamos para envolver rutas con `<AnimatePresence>` o elementos con `<motion.div>`, logrando transiciones fluidas estilo Aplicación Nativa.
