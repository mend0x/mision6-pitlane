# PITLANE — M6 · Boss Final: Next.js

**Alumno:** @Mendo · Web Development I · U-tad

Aplicación web orientada al automovilismo y a la preparación
de sesiones en simuladores de conducción.

PITLANE permite consultar seis circuitos, obtener información
meteorológica y calcular el combustible necesario para completar
una sesión.

Desarrollado con Next.js 16, React, JavaScript y Tailwind CSS v4.

## Instalación y ejecución

Requisitos: Node.js 22.13 o superior y npm.

```bash
npm ci
npm run dev
```

La dirección habitual es `http://localhost:3000`, aunque el puerto
puede cambiar si está ocupado.

Para comprobar el proyecto:

```bash
npm run lint
npm test
npm run build
```

No necesita credenciales, una base de datos ni un backend
independiente.

## Cómo utilizarlo

1. Consultar la página principal.
2. Acceder al catálogo de circuitos.
3. Seleccionar uno de los seis circuitos disponibles.
4. Consultar su longitud y número de vueltas de referencia.
5. Consultar las condiciones meteorológicas.
6. Introducir las vueltas, consumo y reserva de combustible.
7. Calcular el combustible necesario para completar la sesión.

También se pueden recuperar los valores de referencia mediante
una petición GET a la API propia.

## Estructura y responsabilidades

| Archivo | Responsabilidad | Contenido del temario |
| --- | --- | --- |
| `src/app/layout.jsx` | Estructura general de la aplicación | Root Layout |
| `src/app/page.jsx` | Página principal | Server Components |
| `src/app/globals.css` | Sistema de diseño | Tailwind CSS v4, @theme |
| `src/app/circuitos/layout.jsx` | Estructura compartida de circuitos | Layout anidado |
| `src/app/circuitos/page.jsx` | Catálogo de circuitos | App Router, map |
| `src/app/circuitos/[slug]/page.jsx` | Ficha individual | Rutas dinámicas, data fetching |
| `src/app/circuitos/loading.jsx` | Estado de carga | Loading UI |
| `src/app/circuitos/error.jsx` | Gestión de errores | Error Boundary |
| `src/app/circuitos/[slug]/not-found.jsx` | Circuito inexistente | notFound |
| `src/app/api/estrategia/route.js` | API propia | Route Handlers, HTTP |
| `src/components/Calculadora.jsx` | Formulario de combustible | useState, fetch, eventos |
| `src/components/Trazado.jsx` | Representación del circuito | Componentes, props |
| `src/lib/circuitos.js` | Datos de los circuitos | Arrays, objetos, find |
| `src/lib/meteo.js` | Consulta meteorológica | Fetch, async/await |
| `src/lib/estrategia.js` | Cálculo y validación | Funciones puras |
| `tests/` | Pruebas automatizadas | Vitest |

Se han separado los componentes visuales, los datos y la lógica
de negocio para facilitar el mantenimiento y las pruebas.

## App Router

El enrutamiento se gestiona mediante la estructura de archivos
de Next.js.

No se utiliza React Router.

| Ruta | Responsabilidad |
| --- | --- |
| `/` | Página principal |
| `/circuitos` | Catálogo |
| `/circuitos/[slug]` | Ficha individual |
| `/api/estrategia` | API propia |

La navegación entre páginas se realiza mediante Link.

## Layouts anidados

La aplicación dispone de un layout raíz encargado de mantener
la estructura general, la navegación y el pie de página.

Dentro de circuitos se utiliza un segundo layout compartido
por el catálogo y las fichas individuales.

Ambos layouts reciben el contenido correspondiente mediante
la propiedad children.

Esto permite reutilizar elementos comunes sin repetir su
implementación en cada página.

## Rutas dinámicas

La carpeta [slug] permite utilizar una misma página para
representar distintos circuitos.

Por ejemplo:

```text
/circuitos/monza
/circuitos/spa
/circuitos/suzuka
```

El parámetro se obtiene mediante:

```javascript
const { slug } = await params;
```

En Next.js 16, params se recibe de forma asíncrona.

El circuito correspondiente se obtiene mediante find().

Si no existe, se utiliza notFound() para mostrar la interfaz
de circuito no encontrado.

## Server Components y Client Components

Las páginas y layouts son Server Components por defecto.

La consulta meteorológica y la obtención de información de
los circuitos se realizan desde el servidor.

| Componente | Tipo | Motivo |
| --- | --- | --- |
| Página principal | Server | No necesita estado |
| Catálogo | Server | Representación de datos |
| Ficha individual | Server | Obtención de datos |
| Layouts | Server | Estructura compartida |
| Trazado | Server | Representación visual |
| Calculadora | Client | Estado, formulario y eventos |
| error.jsx | Client | Gestión del error y reintento |

La directiva 'use client' se utiliza únicamente en la
calculadora y en el componente de gestión de errores.

La calculadora recibe el slug y las vueltas iniciales
mediante props.

No se convierte toda la aplicación en un Client Component,
ya que la mayoría de sus elementos no necesitan interactividad.

## Data fetching

La información meteorológica se obtiene desde Open-Meteo.

Se consultan los siguientes datos:

- Temperatura del aire.
- Precipitación.
- Velocidad del viento.
- Hora de referencia.

La petición se realiza mediante fetch desde el servidor.

```javascript
const respuesta = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000)
});
```

La opción no-store evita reutilizar una respuesta almacenada
en caché.

También se comprueba response.ok y que la respuesta contenga
los datos necesarios antes de representarla.

La ficha individual utiliza renderizado dinámico.

## Route Handlers

La API propia se encuentra en:

```text
src/app/api/estrategia/route.js
```

Se implementan dos métodos HTTP.

| Método | Responsabilidad |
| --- | --- |
| GET | Obtener valores de referencia |
| POST | Calcular una estrategia de combustible |

La calculadora consume ambos métodos mediante fetch.

GET permite recuperar las vueltas de referencia y los valores
iniciales de consumo y reserva.

POST recibe los datos introducidos en el formulario y devuelve
el resultado del cálculo.

Ejemplo de petición:

```json
{
    "slug": "monza",
    "vueltas": 10,
    "consumo": 2.5,
    "reserva": 3
}
```

Respuesta:

```json
{
    "base": 25,
    "reserva": 3,
    "total": 28,
    "distancia": 57.93
}
```

## Códigos de estado HTTP

| Código | Significado |
| --- | --- |
| 200 | Petición procesada correctamente |
| 400 | Parámetros o datos incorrectos |
| 404 | Circuito no encontrado |

El método POST devuelve 200 porque realiza un cálculo
y no crea un recurso persistente.

No se utiliza 201 porque no se está almacenando una
nueva entidad.

## Formularios y validación

La calculadora utiliza campos controlados mediante useState.

Los valores introducidos se convierten a números antes
de realizar la petición POST.

| Campo | Restricción |
| --- | --- |
| Vueltas | Entero entre 1 y 100 |
| Consumo | Entre 0.1 y 10 litros por vuelta |
| Reserva | Entre 0 y 30 litros |

La validación se realiza tanto en el formulario como
en el servidor.

La validación del cliente mejora la experiencia de usuario,
mientras que la del servidor evita procesar peticiones
incorrectas enviadas directamente a la API.

## Lógica de negocio

El cálculo del combustible se encuentra separado de
los componentes y del Route Handler.

La fórmula utilizada es:

```text
Combustible base = vueltas * consumo

Combustible total = combustible base + reserva

Distancia = vueltas * longitud del circuito
```

La función calcularEstrategia() valida los datos y devuelve
el resultado correspondiente.

Se mantiene como función pura para facilitar las pruebas
automatizadas y evitar efectos secundarios.

## Gestión de errores

Se utilizan los mecanismos proporcionados por Next.js.

| Archivo | Responsabilidad |
| --- | --- |
| `loading.jsx` | Mostrar el estado de carga |
| `error.jsx` | Gestionar errores durante el renderizado |
| `not-found.jsx` | Mostrar una página no encontrada |

La función notFound() se utiliza cuando el slug no
corresponde a ningún circuito.

Los errores de comunicación con Open-Meteo se propagan
al componente de gestión de errores.

El formulario también controla los errores devueltos
por la API propia.

## Tailwind CSS v4

La configuración se realiza directamente en CSS:

```css
@import "tailwindcss";
```

No se utiliza tailwind.config.js ni la configuración
correspondiente a Tailwind v3.

La interfaz sigue una filosofía utility-first y mobile-first.

## Sistema de diseño

Los valores reutilizables se definen mediante @theme.

| Token | Finalidad |
| --- | --- |
| `--color-asfalto` | Fondo principal |
| `--color-panel` | Fondo de tarjetas |
| `--color-borde` | Bordes |
| `--color-acento` | Rojo principal |
| `--color-suave` | Texto secundario |
| `--font-sans` | Tipografía |
| `--radius-tarjeta` | Bordes redondeados |

Tailwind genera utilidades a partir de estos tokens,
como bg-asfalto, bg-panel, text-acento y rounded-tarjeta.

La estética está inspirada en el automovilismo mediante
una combinación de fondos oscuros y rojo como color principal.

## Diseño responsive

La aplicación sigue un enfoque mobile-first.

El catálogo utiliza:

```text
grid sm:grid-cols-2 lg:grid-cols-3
```

Esto permite mostrar una, dos o tres columnas dependiendo
del tamaño de la pantalla.

Flexbox se utiliza en la navegación y en distribuciones
principalmente unidimensionales.

Grid se utiliza en el catálogo, la ficha individual
y el formulario.

Los breakpoints se gestionan mediante CSS, sin calcular
el ancho de la pantalla con JavaScript.

## Bonus — Tests con Vitest

Se incluyen 23 pruebas automatizadas distribuidas entre
tres archivos.

| Archivo | Responsabilidad |
| --- | --- |
| `estrategia.test.js` | Cálculos, validación y casos límite |
| `api.test.js` | Comportamiento y respuestas HTTP |
| `meteo.test.js` | Datos meteorológicos y errores |

Para ejecutar las pruebas:

```bash
npm test
```

Para ejecutarlas en modo observación:

```bash
npm run test:watch
```

Se comprueban resultados observables, entradas incorrectas,
valores límite y códigos de estado.

Las pruebas meteorológicas utilizan respuestas simuladas
para evitar depender de la conexión a Internet.

No se utiliza React Testing Library porque las pruebas
se centran en la lógica y los Route Handlers.

## Uso de IA

**Herramienta:** ChatGPT (OpenAI).

Se ha utilizado ChatGPT en modalidad de generación asistida
de código, siguiendo la rúbrica de la Misión 6 y los documentos
de las unidades anteriores.

Se proporcionaron también los ejercicios de clase de las
unidades 6 y 7 como referencia.

**Metodología inicial**

Se solicitó una aplicación completa que utilizase Next.js 16,
cumpliese los requisitos de la misión y mantuviese una
estructura sencilla de comprender y defender.

La IA propuso PITLANE y proporcionó directamente el código,
la configuración inicial, las pruebas y la documentación.

**Qué se delegó a la IA**

- Propuesta inicial del proyecto.
- Organización de archivos y componentes.
- Implementación del App Router.
- Creación de layouts anidados y rutas dinámicas.
- Consulta meteorológica desde el servidor.
- Implementación de la API propia.
- Formulario y lógica de cálculo.
- Sistema de diseño mediante Tailwind.
- Gestión de errores.
- Generación de pruebas con Vitest.
- Scripts de instalación y actualización.
- Redacción del README.

**Supervisión y errores detectados**

Durante la instalación se detectaron advertencias de
compatibilidad entre ESLint 10 y los plugins utilizados
por Next.js.

Se solicitó una corrección para utilizar ESLint 9.

También apareció un error durante la descarga automática
del compilador SWC en Windows.

Se solicitó la instalación explícita de la dependencia
correspondiente.

Durante el arranque se detectó además un error EACCES
al utilizar el puerto 8080.

En cuanto al diseño, se decidió sustituir el verde inicial
por rojo para conseguir una estética más relacionada
con el automovilismo.

Los trazados inicialmente generados por la IA eran
representaciones aproximadas y no se correspondían
suficientemente con los circuitos originales.

Por este motivo, se solicitó su sustitución por recursos
SVG externos.

Los scripts iniciales de actualización también presentaron
errores al identificar los circuitos y localizar la carpeta
del proyecto.

Estos errores se detectaron mediante la salida de PowerShell.

**Prompts reales utilizados**

> «Cumple todos los requisitos, que sea muy fácil de defender,
> para copiar y pegar en VScode»

> «cambia ese verde por un rojo»

> «una cosa, los circuitos no se parecen nada, no puedes
> sutituir los circuitos por imagenes reales dle trazado
> que puedas sacar de algun sitio?»

La asistencia incluye generación directa de código,
explicaciones, documentación y propuestas de corrección.

## Autopsia

### 1. Elección del proyecto

Se eligió una aplicación relacionada con el automovilismo
para integrar los conceptos de la unidad dentro de una
misma temática.

Se evitó introducir autenticación y bases de datos para
mantener una estructura comprensible.

### 2. App Router

Se utilizó el sistema de rutas basado en archivos.

La carpeta [slug] permite reutilizar la misma implementación
para representar todos los circuitos.

### 3. Separación entre servidor y cliente

Se mantuvieron las páginas como Server Components.

La interactividad se concentró en la calculadora para
evitar utilizar use client de forma innecesaria.

### 4. API propia

Se eligió implementar una API de cálculo en lugar de
una API que almacenase información.

Esto permite utilizar GET y POST, validar los datos
y trabajar con códigos HTTP sin depender de una base
de datos.

### 5. Obtención de datos

Se utiliza Open-Meteo para obtener información meteorológica.

La petición se realiza desde el servidor, evitando
utilizar useEffect para la carga inicial.

### 6. Diseño visual

Inicialmente se utilizaba verde como color principal.

Posteriormente se sustituyó por rojo mediante el token
color-acento.

Esto permite modificar la identidad visual sin cambiar
individualmente todos los componentes.

### 7. Instalación y dependencias

Durante las pruebas de instalación aparecieron problemas
de compatibilidad con ESLint y con la descarga de SWC
en Windows.

Se solicitaron correcciones específicas para resolverlos.

### 8. Testing

Se separó la lógica de negocio de los componentes para
facilitar las pruebas automatizadas.

Se incluyen pruebas sobre casos límite, resultados de
los cálculos y respuestas HTTP.

### 9. Historial de Git

El proyecto se preparó localmente antes de publicarse.

El historial incluye diez commits vacíos identificados
como tales, que no representan modificaciones funcionales
ni nuevas etapas de desarrollo.

## Verificación

Comprobaciones manuales antes de entregar:

1. Ejecutar npm run lint.
2. Ejecutar npm test.
3. Ejecutar npm run build.
4. Consultar la página principal.
5. Navegar por el catálogo.
6. Abrir las seis fichas individuales.
7. Introducir un slug inexistente.
8. Consultar los datos meteorológicos.
9. Recuperar los valores de referencia mediante GET.
10. Calcular el combustible mediante POST.
11. Introducir valores incorrectos.
12. Comprobar los códigos HTTP en Network.
13. Revisar la interfaz en diferentes resoluciones.
14. Comprobar que no quedan archivos innecesarios.

## Limitaciones conocidas

- El catálogo contiene seis circuitos.
- No existe autenticación de usuarios.
- No se almacenan las estrategias calculadas.
- Los datos de consumo son estimaciones para simuladores.
- La meteorología real depende de Open-Meteo.
- Los datos meteorológicos no representan sensores de pista.
- No se calcula la degradación de neumáticos.
- No existe una base de datos.
- La aplicación no está destinada a competición real.

## Fuentes

- Documentación de Next.js.
- Documentación de React.
- Documentación de Tailwind CSS v4.
- Documentación de Vitest.
- Open-Meteo.
- Temario de Web Development I, unidades 1 a 7.

## Despliegue

URL de producción: pendiente de desplegar.

---

**Proyecto académico desarrollado por Sergio Mendo Expósito
para M6 · Boss Final: Next.js — Web Development I, U-tad.**
## Creditos de los trazados

# Creditos de los trazados

- Proyecto: F1 Circuits SVG
- Autor original: Jules Roy
- Fuente: https://github.com/f1db/f1-circuits-svg
- Licencia: CC BY 4.0
- Configuraciones utilizadas: 2026
- Imagenes SVG originales sin modificaciones.
