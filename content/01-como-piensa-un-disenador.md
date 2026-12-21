# Módulo 1: Cómo piensa un diseñador

**Tiempo estimado: ~3,5 h**

| Parte | Tiempo |
|---|---|
| Concepto | 30 min |
| Analizar | 45 min |
| Rediseñar | 40 min |
| Crear desde cero | 60 min |
| Háblale a la IA | 30 min |
| Autoevaluación | 10 min |

---

## 1. Concepto

### Diseñar no es decorar, es resolver un problema

El error más común de quien empieza, y también de quien le pide cosas a una IA, es empezar por las pantallas: "quiero una app con un menú abajo y tarjetas". Un diseñador empieza por este orden:

**Problema → Usuario → Objetivo → Tarea → Flujo → Pantallas → Estilo**

Cada paso condiciona el siguiente. Si saltas directamente a las pantallas, la IA te dará una app genérica que se parece a todas y no resuelve nada concreto.

### Ejemplos reales

- **Uber**
  - *Problema:* conseguir un coche sin llamar a un taxi, sin negociar y sin esperar a ciegas.
  - *Objetivo del usuario:* llegar a un destino.
  - *Reflejo en el diseño:* al abrir la app ves un mapa y una sola pregunta, "¿A dónde vas?". Todo lo demás (precio, conductor, pago) viene después, en el orden en que lo necesitas.
- **Duolingo**
  - *Problema:* aprender un idioma es largo y la gente lo abandona.
  - *Objetivo del negocio:* que vuelvas cada día.
  - *Reflejo en el diseño:* lecciones de 5 minutos, rachas, recordatorios y celebraciones. Casi todo el diseño sirve a un objetivo: la retención.
- **Google Maps**
  - *Tarea principal:* llegar de A a B.
  - *Reflejo en el diseño:* el buscador está arriba, grande y accesible con el pulgar. Es lo primero que tocas porque es lo que más haces.

Fíjate en que no hemos hablado de colores ni de botones. El estilo viene al final.

### La ficha de 6 líneas

Es tu herramienta de este módulo. Antes de diseñar nada, rellénala:

1. **Problema**: qué le duele a alguien, en una frase.
2. **Usuario**: quién es, con detalles concretos.
3. **Objetivo del usuario**: qué quiere conseguir.
4. **Objetivo del negocio**: qué necesita la app para existir (ingresos, hábito, datos...).
5. **Tarea principal**: lo más importante que hará en la app.
6. **Flujo**: los pasos de esa tarea, de 5 a 8.

**Ejemplo resuelto (app de recetas):**

| | |
|---|---|
| Problema | "Llego cansado a casa, no sé qué cocinar y acabo pidiendo comida a domicilio." |
| Usuario | Persona de 25-40 años, trabaja fuera, cocina entre semana con poco tiempo y nivel básico. |
| Objetivo del usuario | Decidir la cena en menos de 2 minutos con lo que ya tiene en casa. |
| Objetivo del negocio | Que vuelva cada semana, para que acabe pagando una suscripción premium. |
| Tarea principal | Encontrar una receta rápida con los ingredientes que tiene. |
| Flujo | 1. Abrir la app → 2. Indicar ingredientes o tiempo disponible → 3. Ver 3-5 recetas sugeridas → 4. Abrir una → 5. Cocinar paso a paso → 6. Guardar o valorar. |

Cuando tienes esto, las pantallas casi se deducen solas. Con "app de recetas bonita" no se deduce nada.

---

## 2. Vocabulario clave

| Término | Definición en una línea |
|---|---|
| **UX** (User Experience, experiencia de usuario) | Cómo se siente y cómo funciona usar el producto: si consigues tu objetivo con facilidad o sufres. |
| **UI** (User Interface, interfaz de usuario) | Lo que ves y tocas: pantallas, botones, textos, colores. |
| **Usuario / persona** | La persona concreta para la que diseñas, descrita con detalles (no "todo el mundo"). |
| **Problema** | Lo que le duele al usuario hoy, antes de que exista tu app. |
| **Objetivo** | Lo que se quiere conseguir. Hay dos: el del usuario y el del negocio. A veces chocan. |
| **Tarea** (o caso de uso) | Una acción concreta que el usuario quiere completar, como "pedir un coche" o "añadir un gasto". |
| **Flujo (de usuario)** | La secuencia de pasos o pantallas que recorre alguien para completar una tarea. |
| **Fricción** | Cualquier cosa que cuesta esfuerzo: un paso de más, un campo confuso, una espera. |

---

## 3. Ejercicios

### A. Analizar: reconstruye el diseño de una app real

**Elige una:** Duolingo, Wallapop o Google Maps. Ábrela y no mires aún cómo se ve. Responde por escrito (no más de 3-4 líneas por pregunta):

1. ¿Qué **problema** resuelve? Escríbelo como una frase de dolor real.
2. ¿Quién es su **usuario** principal? Dame 3 rasgos concretos.
3. ¿Cuál es el **objetivo del usuario** y cuál el **del negocio**? ¿Se alinean en algún momento? ¿Y chocan?
4. ¿Cuál es la **tarea principal**? Cuenta cuántos toques (taps) y pantallas hay desde que abres la app hasta que la completas.
5. Mira la **primera pantalla** que ves al abrir. ¿Qué te muestra y qué deja fuera? ¿Por qué crees que eligieron eso?
6. Encuentra **un punto de fricción** y explica por qué lo es.
7. Escribe la **ficha de 6 líneas** de esa app, como si fueras su diseñador.

### B. Rediseñar: un registro con demasiada fricción

Un gimnasio tiene este formulario de registro, todo en una sola pantalla:

> Nombre · Apellidos · DNI · Dirección completa · Teléfono · Email · Fecha de nacimiento · Contraseña · Repetir contraseña · "¿Cómo nos conociste?" · Foto de perfil · Datos de la tarjeta bancaria · Aceptar términos

Un 70 % de la gente abandona sin terminar. Tu trabajo, sin dibujar nada:

1. Define en una línea el **objetivo** de este flujo. Tiene que ser concreto, por ejemplo "que la persona tenga una cuenta y pueda reservar su primera clase".
2. Clasifica cada campo en tres columnas: **imprescindible ahora / puede esperar / eliminar**. Justifica en una frase cada decisión no obvia.
3. Escribe el **nuevo flujo** como una lista de pasos o pantallas (por ejemplo "Paso 1: ..., Paso 2: ...") y di qué datos se piden en cada una.
4. Responde: ¿qué has **perdido** con tu rediseño? Todo rediseño tiene un coste, y quiero ver que lo identificas.

### C. Crear desde cero: app de gastos compartidos

Te encargan diseñar una app para que **amigos que viajan o viven juntos apunten gastos y sepan quién debe cuánto a quién**, sin discusiones ni hojas de cálculo.

1. Rellena la **ficha de 6 líneas** completa. No vale poner "todo el mundo" como usuario.
2. Escribe el **flujo de la tarea principal**, "añadir un gasto y ver cómo queda la cuenta", en **7 pasos o menos**.
3. Elige **una situación real** (por ejemplo "estamos cenando y alguien paga por todos") e indica en qué paso del flujo se vería si la app falla.
4. **Todavía no dibujes pantallas.** Eso llega en el módulo 4.

### D. Háblale a la IA

**Prompt de principiante** (lo que escribiría casi cualquiera):

> Hazme una app de gastos compartidos con un diseño bonito y moderno.

Con esto la IA tiene que **inventarse** todo lo importante: quién la usa, qué hace primero, qué pantallas existen. Lo que te devuelva será genérico.

**Tu tarea:** escribe un prompt para tu app de gastos compartidos (ejercicio C) que incluya:

- el problema y el usuario,
- los dos objetivos,
- la tarea principal,
- el flujo paso a paso,
- **ninguna** instrucción de estilo visual todavía (eso llega en los módulos 5-6),
- una petición clara de qué quieres que te devuelva, por ejemplo "descríbeme las pantallas necesarias y qué contiene cada una, sin código".

**Para que veas el nivel esperado**, así habría escrito un diseñador el prompt de la app de recetas:

> Actúa como diseñador de producto. Estoy diseñando una app móvil de recetas.
> **Problema:** a personas que llegan cansadas del trabajo les cuesta decidir qué cocinar y acaban pidiendo a domicilio.
> **Usuario:** 25-40 años, cocina entre semana con poco tiempo, nivel básico.
> **Objetivo del usuario:** decidir la cena en menos de 2 minutos con lo que tiene en casa. **Objetivo del negocio:** que vuelva cada semana y acabe suscribiéndose.
> **Tarea principal / flujo:** abrir → indicar ingredientes o tiempo → ver 3-5 recetas → abrir una → cocinar paso a paso → guardar o valorar.
> **Lo que quiero:** lista de las pantallas necesarias, qué información y qué acciones tiene cada una, y qué quedaría fuera de la primera versión. Sin código ni estilo visual todavía.

Entrega tu versión. Recibirás la versión experta para tu app y una explicación de las diferencias.

---

## 4. Autoevaluación

Contesta con tus palabras. Si te cuesta alguna, repite la parte del concepto que toque.

1. Una app tiene una pantalla de inicio preciosa, pero hacer lo más importante requiere 9 pasos y varios formularios. ¿Dónde está el fallo, en UX o en UI? ¿Qué término del vocabulario lo describe?
2. Explica la diferencia entre objetivo del usuario y objetivo del negocio. Pon un ejemplo de una app real en la que choquen, por ejemplo cancelar una suscripción o las notificaciones.
3. Corrige esta frase, que está mal planteada como problema: *"Necesitamos una app con un botón para comprar."* ¿Qué problema real habría detrás?

**Cómo sabes que lo has entendido:**

- En la pregunta 1 distingues que el fallo está en el flujo (UX), no en el aspecto.
- En la 2 das un ejemplo concreto donde lo que quiere la empresa perjudica al usuario.
- En la 3 pasas de una solución ("un botón") a un problema que le duele a alguien.

---

## Cómo entregar

Entrega **todo en un solo mensaje** (ejercicios A, B, C y D y las 3 respuestas de autoevaluación). Texto normal vale, y no hace falta que sea largo. También puedes enviar fotos de bocetos en papel. El feedback será directo: qué está bien, qué falla y por qué.
