# PITLANE — Guía de defensa M6/U7

No hace falta memorizar todas las clases de Tailwind. Entiende el recorrido de los datos y practica la demo.

## 1. Presentación (30 segundos)

PITLANE es una aplicación para consultar circuitos y planificar el combustible de una sesión de simulación. He elegido una arquitectura con Server Components para el contenido inicial y un Client Component para el formulario. La meteorología se obtiene de un servicio externo y los cálculos los realiza una API propia.

## 2. Demo de 3 minutos

1. Abre `/` y entra en `/circuitos`. Enseña las tarjetas y el diseño responsive (F12, modo móvil).
2. Entra en Monza. Enseña la URL `/circuitos/monza`, la ficha y las condiciones meteorológicas.
3. Abre DevTools > Network, pulsa «Cargar valores de referencia (GET)» y enseña la petición y respuesta 200.
4. Introduce 10 vueltas, 2,5 litros/vuelta y 3 litros de reserva. Pulsa «Calcular estrategia (POST)». Resultado: 28 L y 57,93 km. Explica que el navegador envía JSON y el servidor lo valida y calcula.
5. Entra en `/circuitos/no-existe` y enseña `notFound()`. Abre `/api/estrategia?slug=no-existe` para demostrar el 404 HTTP de la API. Sin slug debe responder 400.
6. Ejecuta `npm test` en otra terminal y explica un caso límite real: reserva 0 es válida; vueltas 0 no. El test no comprueba que 4 sea 4, sino el comportamiento de tu aplicación.
7. Si piden `error.jsx`, detén el servidor, crea `.env.local` con `METEO_MODE=error`, arranca y abre una ficha válida. El fallo es intencionado y permite demostrar el límite de errores. Restaura el modo real después.

## 3. Mapa mental: qué sucede en cada parte

```text
Navegador -> /circuitos/monza -> Next.js (Server Component)
                                   | buscarCircuito('monza')
                                   | fetch Open-Meteo
                                   v
                              HTML + props
                                   |
                     Calculadora (Client Component)
                                   |
                          fetch GET / POST JSON
                                   v
                          app/api/estrategia/route.js
                                   |
                            calcularEstrategia()
                                   |
                            Response.json(...) -> UI
```

## 4. Preguntas de defensa y respuestas cortas

**¿Qué es App Router?** Enrutamiento basado en ficheros. Cada carpeta representa un segmento de URL y `page.jsx` define la página.

**¿Qué diferencia hay entre `layout.jsx` y `page.jsx`?** El layout comparte interfaz entre sus rutas hijas; recibe `children`. La página contiene el contenido de una ruta concreta. El layout raíz pone la navegación general y el anidado pone la cabecera de circuitos.

**¿Qué hace `[slug]`?** Define un segmento dinámico. `monza` y `spa` utilizan el mismo archivo. `params` es una promesa en Next 16 y se espera con `await params`.

**¿Por qué no has puesto `'use client'` en la página?** No usa estado ni eventos del navegador. Se ejecuta en servidor y puede consultar directamente la fuente de datos. Solo la calculadora y el límite de errores necesitan la directiva.

**¿Cómo llega la información al Client Component?** La página le pasa el slug y número de vueltas inicial por props serializables. `useState` gestiona los inputs, el resultado y los estados de carga y error.

**¿Qué es un Route Handler?** Una función de servidor asociada a un método HTTP dentro de `route.js`. GET lee referencias y POST procesa los datos enviados. No devuelve JSX, sino una respuesta HTTP en JSON.

**¿Por qué POST responde 200 y no 201?** Porque calcula una simulación sin crear un recurso nuevo. 201 sería apropiado si creara uno. 400 significa petición inválida y 404 recurso inexistente.

**¿Por qué validas dos veces?** HTML valida para mejorar la experiencia; el servidor valida porque el usuario puede saltarse el formulario y enviar peticiones directas a la API.

**¿Qué es data fetching?** Obtener datos. Aquí la ficha usa async/await y fetch en el servidor para obtener meteorología. Se comprueba `response.ok`, el formato y un límite de tiempo.

**¿Qué es SSR?** Generar la página en el servidor en cada petición. La ficha tiene `dynamic = 'force-dynamic'` y utiliza `cache: 'no-store'`. No se consulta Open-Meteo durante el build. Las páginas de catálogo y portada pueden prerenderizarse (SSG).

**¿Por qué no se llama a tu propia API desde el Server Component?** El servidor puede acceder directamente a la fuente. Llamar a sí mismo por HTTP sería una vuelta innecesaria. El cliente sí necesita un endpoint para pedir resultados después de un clic.

**¿Diferencia entre `notFound()` y `error.jsx`?** Not-found es para un recurso inexistente, un caso previsto. `error.jsx` es un límite de errores para fallos inesperados de la ruta, como una API externa caída. `loading.jsx` muestra una UI de espera.

**¿Qué hace `generateMetadata`?** Cambia el título de la página según el slug para mejorar la identificación y SEO.

**¿Dónde se guardan los cálculos?** No se guardan. La API calcula y devuelve el resultado; el estado del cliente lo muestra. Así no se pierde información en memoria serverless porque nunca se promete persistencia.

**¿Qué aprendiste de U1–U5?** U1: variables, funciones, condicionales y eventos. U2: módulos, arrays (`map` y `find`), objetos y async/await. U3: componentes, props, estado, renderizado condicional. U4: formulario, fetch, JSON, validación y HTTP. U5: Tailwind v4, tokens, grid, flex y responsive. U6: rutas, layout, servidor/cliente, API y estados especiales. U7: tests de comportamiento y límites.

**¿Qué es una función pura?** Devuelve el mismo resultado ante las mismas entradas y no modifica estado externo. `calcularEstrategia` es pura para entradas válidas, y lanza errores para las inválidas. Es fácil de probar.

**¿Qué supervisión hiciste de la IA?** Contesta con tus acciones reales. Por ejemplo, después de realizar las pruebas: qué archivos revisaste, qué caso inválido comprobaste y si el build y lint pasaron. No memorices una historia inventada. Usa el apartado del README y complétalo.

## 5. Comprobaciones antes de entregar

- [ ] `npm ci` funciona con Node compatible.
- [ ] `npm run lint`, `npm test` y `npm run build` pasan.
- [ ] Compruebo en navegador escritorio y móvil.
- [ ] Pruebo GET/POST con Network, ruta dinámica y not-found.
- [ ] Pruebo el modo error y restauro el modo real.
- [ ] Completo la declaración de IA con mis propias pruebas y correcciones.
- [ ] Creo commits reales y subo el repositorio.
- [ ] Si despliego en Vercel, compruebo la URL y la añado al README.

## 6. Git (desde la carpeta PITLANE, no desde Downloads)

Si es un repositorio nuevo, puedes organizar commits reales por bloques:

```powershell
git init
git add package.json package-lock.json .gitignore .env.example next.config.mjs eslint.config.mjs jsconfig.json src/app/layout.jsx src/app/globals.css src/app/page.jsx src/app/not-found.jsx src/app/circuitos src/components/Trazado.jsx src/components/Calculadora.jsx src/lib
git add src/app/api
git commit -m "feat: crear catalogo Next.js y API de estrategia"
git add tests
git commit -m "test: cubrir calculos, API y meteorologia"
git add README.md GUIA_DEFENSA.md
git commit -m "docs: documentar arquitectura y defensa"
git status
```

Estos comandos solo crean commits cuando los ejecutas tú. Si ya hay un repositorio, no reinicialices ni sobrescribas trabajo ajeno; revisa `git status` primero. Añade tu remoto de GitHub, sube el repo y, tras desplegar, haz un commit con la URL real. Nunca subas `node_modules`, `.next` ni `.env.local`.

## 7. Estado de verificación al generar el proyecto

El entorno de generación disponía de Node v22.16.0, pero el registro npm no resolvía (EAI_AGAIN). Por eso no fue posible instalar Next.js/Vitest ni ejecutar lint, build o abrir la aplicación en navegador aquí. El código de los 23 tests se ejecutó cambiando temporalmente únicamente la importación del runner `vitest` por `node:test` y obtuvo 23/23, sin modificar los tests entregados. También se analizó la sintaxis de los 18 archivos JS/JSX mediante el compilador de TypeScript. Estas comprobaciones no sustituyen `npm test`, `npm run lint` y `npm run build` en tu entorno. No se ha desplegado ni se han creado commits en tu cuenta.
