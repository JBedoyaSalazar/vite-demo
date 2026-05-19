# Vite Demo - Arquitectura de Aplicación y Módulo de Librería

Este proyecto es un entorno avanzado basado en **Vite 8** configurado con una arquitectura dual. Permite tanto el desarrollo y compilación de una aplicación web moderna (SPA) como la empaquetación independiente de una librería reutilizable en múltiples formatos (ESM y UMD).

---

## 🛠️ Características Principales

*   **Arquitectura Dual de Compilación (Pipeline Dinámico):** Configuración en `vite.config.js` mediante una función callback en `defineConfig` para ejecutar compilaciones condicionales basadas en el parámetro `mode`.
*   **Procesamiento Nativo de SCSS:** Integración directa con el compilador oficial de Sass para dar soporte a hojas de estilo avanzadas `.scss` con HMR (Hot Module Replacement) instantáneo.
*   **Módulos de CSS (CSS Modules):** Encapsulación de estilos a nivel de componente (`button.module.css`) para evitar colisiones en el árbol global de estilos.
*   **Carga Dinámica de Módulos (Glob Imports):** Uso de `import.meta.glob` para la resolución y carga perezosa (lazy-loading) de submódulos JavaScript en tiempo de ejecución.
*   **Importaciones de JSON con Atributos de Importación:** Implementación del estándar ESM moderno mediante la sintaxis `import ... with { type: 'json' }`.

---

## 📂 Estructura del Proyecto

La organización del código está estructurada de manera modular para separar la aplicación web de la lógica de librería:

```text
vite-demo/
├── dist/                     # Directorio unificado de salida para compilaciones
├── lib/                      # Núcleo de la librería reutilizable
│   └── main.js               # Punto de entrada y lógica matemática (Función sum)
├── module/                   # Módulos JS cargados dinámicamente mediante glob
│   ├── module1.js
│   └── module2.js
├── public/                   # Recursos estáticos servidos directamente
├── src/                      # Código fuente de la aplicación principal
│   ├── assets/               # Imágenes, logotipos y recursos multimedia
│   ├── button.module.css     # Estilo encapsulado para componentes
│   ├── counter.js            # Lógica interactiva del contador
│   ├── main.js               # Punto de entrada de la aplicación
│   ├── style.scss            # Hoja de estilos globales (Sass/SCSS)
├── data.json                 # Almacenamiento local de datos estructurados (JSON)
├── index.html                # Plantilla HTML base y punto de anclaje de la aplicación
├── package.json              # Configuración de dependencias y scripts de ejecución
└── vite.config.js            # Configuración programática avanzada de Vite
```

---

## ⚙️ Configuración del Pipeline de Compilación

La lógica en [vite.config.js](./vite.config.js) utiliza la inyección de entorno de Vite para retornar dos objetos de configuración distintos según el comando de compilación ejecutado:

### Compilación de Aplicación (Por Defecto)
Genera la SPA optimizada con todas sus dependencias transpiles a partir de `index.html`. Limpia el directorio `/dist` al inicio para garantizar consistencia.

### Compilación de Librería (`--mode lib`)
Compila únicamente el punto de entrada de la librería (`lib/main.js`) en formatos **ES Module (ESM)** y **UMD**. Mantiene los archivos de la aplicación previamente generados en `/dist` desactivando la limpieza del directorio (`emptyOutDir: false`).

---

## 🚀 Scripts de Ejecución y Flujo de Trabajo

Todos los comandos esenciales se gestionan a través de `package.json`:

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo ultra-rápido con soporte HMR. |
| `npm run build` | Ejecuta secuencialmente el build de la aplicación y el build de la librería. |
| `npm run preview` | Levanta un servidor web local para visualizar y probar el resultado de producción en `/dist`. |

### Flujo de Compilación Secuencial
Al ejecutar `npm run build`, la terminal ejecuta:
```bash
vite build && vite build --mode lib
```

1.  **Fase 1 (`vite build`):** Genera la estructura HTML, CSS unificado y bundles de JS optimizados con *code-splitting* para los módulos dinámicos.
2.  **Fase 2 (`vite build --mode lib`):** Añade al mismo directorio `/dist/` los archivos empaquetados de la librería:
    *   `dist/my-library.js` (Módulo ES moderno).
    *   `dist/my-library.umd.cjs` (Formato UMD compatible con entornos legacy).

---

## 💻 Ejemplos de Lógica del Sistema

### 1. Función de Suma con Argumentos Infinitos (`lib/main.js`)
Lógica interna de la librería que procesa cualquier cantidad de parámetros de entrada aplicando programación funcional:
```javascript
export function sum(...args) {
  return args.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}
```

### 2. Importación y Carga Dinámica de Módulos (`src/main.js`)
Implementación de carga asíncrona mediante coincidencia de patrones en rutas:
```javascript
const modules = import.meta.glob('../module/*.js')

for (const path in modules) {
  modules[path]().then((module) => {
    console.log(`Módulo cargado desde: ${path}`, module);
  })
}
```

### 3. Importación Segura de Estructuras JSON
Carga de archivos locales estructurados respetando los últimos estándares de ECMAScript:
```javascript
import { user } from '../data.json' with { type: 'json' }
```

---

## 📈 Escalabilidad a Futuro: Transición a React
Este entorno está preparado para escalar hacia frameworks modernos. Para migrar a **React** manteniendo la configuración dual actual, solo se requiere:
1.  Instalar los paquetes core: `npm install react react-dom`.
2.  Instalar el plugin compilador: `npm install -D @vitejs/plugin-react`.
3.  Registrar el plugin en la rama de retorno de la aplicación en `vite.config.js` (`plugins: [react()]`).
