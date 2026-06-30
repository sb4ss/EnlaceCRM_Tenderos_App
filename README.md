# EnlaceCRM App

Aplicación web React construida sobre Vite, TypeScript, PWA y una arquitectura limpia y modular.

---

## Arquitectura del Proyecto: Feature-Driven Design

Para estructurar la aplicación, hemos implementado una **Arquitectura Orientada a Características (Feature-Driven Architecture)** combinada con capas limpias.

En lugar de agrupar los archivos por su tipo técnico (ej. poner todos los componentes juntos, todos los hooks juntos, etc.), los agrupamos por su **funcionalidad de negocio** (ej. autenticación, clientes, reportes). Esto hace que el código sea modular, fácil de mantener y auto-contenido.

### Estructura de Directorios

Aquí está la distribución simplificada del código dentro de la carpeta `src/`:

```
src/
├── core/                  # El "Cerebro" Global
│   └── animations/        # Configuración global de transiciones y animaciones
│
├── components/            # Los "Ladrillos" Básicos (UI Primitives)
│   └── ui/                # Componentes visuales genéricos y reutilizables (ej. Spinner)
│
├── features/              # Las "Funcionalidades de Negocio" (Módulos)
│   └── auth/              # Módulo de Autenticación / Carga Inicial
│       └── components/    # Componentes específicos de este módulo (InitialLoader)
│
├── App.tsx                # Coordinador Principal de Vistas
├── main.tsx               # Punto de entrada de React (Renders)
└── index.css              # Estilos globales y variables de diseño (colores, fuentes)
```

---

## Descripción de las Capas

### 1. `core/` (El Núcleo)

Contiene todo lo que es global, independiente de la interfaz de usuario y que no pertenece a una característica de negocio en particular.

* **Ejemplo actual**: [transitions.ts](file:///d:/software/EnlaceCRM_App/src/core/animations/transitions.ts) contiene las definiciones de animación (`fadeInUp`) que pueden ser reutilizadas en cualquier parte de la aplicación.

### 2. `components/` (Componentes Compartidos)

Aquí colocamos los componentes visuales más básicos y genéricos que no tienen lógica de negocio. Son piezas abstractas de diseño que se pueden usar en múltiples módulos.

* **Ejemplo actual**: [Spinner.tsx](file:///d:/software/EnlaceCRM_App/src/components/ui/Spinner.tsx) es un componente genérico de carga que no sabe qué datos se están cargando ni a qué flujo pertenece.

### 3. `features/` (Características del Negocio)

Es el corazón de la arquitectura. Cada subcarpeta aquí adentro representa una funcionalidad del negocio.
Si el día de mañana agregamos una sección de "Clientes" o "Facturas", crearíamos `src/features/clientes/` y `src/features/facturas/`.

* **Módulo actual**: `src/features/auth/`
  * [InitialLoader.tsx](file:///d:/software/EnlaceCRM_App/src/features/auth/components/InitialLoader.tsx): Componente que maqueta la pantalla de bienvenida con el logotipo de la marca (`enlaceFiado.png`) y el loader.
  * [InitialLoader.css](file:///d:/software/EnlaceCRM_App/src/features/auth/components/InitialLoader.css): Estilos Vanilla CSS dedicados para centrar el loader y definir el tamaño del logotipo.

---

## Flujo de Carga Inicial (Cómo Funciona)

1. **Entrada**: La aplicación arranca en [main.tsx](file:///d:/software/EnlaceCRM_App/src/main.tsx) montando el componente `<App />` de [App.tsx](file:///d:/software/EnlaceCRM_App/src/App.tsx).
2. **Estado**: `App.tsx` inicializa un estado `isLoading = true`.
3. **Animación de Entrada**: Mientras `isLoading` es verdadero, se renderiza la pantalla `<InitialLoader />` envuelta en `<AnimatePresence>` de la biblioteca de animaciones `motion/react`.
    * Esto activa la animación `fadeInUp`, haciendo que el loader aparezca suavemente desde la izquierda.
4. **Espera Visual**: Simulamos un retardo de 2.5 segundos para mostrar el cargador (en el futuro, aquí se consultarán tokens del cliente en la URL o localStorage para loguearse con la API de EnlaceCRM).
5. **Animación de Salida**: Tras cumplirse el tiempo, `isLoading` cambia a `false`. `<AnimatePresence>` se encarga de desvanecer suavemente el loader hacia la derecha (`exit` animation).
6. **Dashboard**: Se muestra el contenido principal del dashboard.

---

## Estilos y Animaciones

* **Variables CSS**: Los colores primarios (`--primary`), fondos (`--bg-color`) y tipografías se definen de manera centralizada en [index.css](file:///d:/software/EnlaceCRM_App/src/index.css), respetando automáticamente si el sistema operativo del usuario está en Modo Claro u Oscuro.
* **Vanilla CSS**: En lugar de Tailwind CSS, se utiliza CSS nativo para mantener el proyecto libre de dependencias complejas de compilación de estilos, mejorando la velocidad de carga en dispositivos móviles (PWA).
* **Framer Motion (`motion/react`)**: Proporciona transiciones suaves a nivel de componentes para dar una experiencia fluida tipo App Nativa.
