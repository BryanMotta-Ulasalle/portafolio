# Portafolio de Bryan David Motta Bedregal

Implementación definitiva local basada en Índice 2.0. React, JavaScript/JSX, Vite y Tailwind CSS; iconos de Lucide. Sin nuevas dependencias, backend ni base de datos. Publicado en https://portafolio-bryanmotta.pages.dev/.

## Ejecutar

- `npm install` si faltan dependencias.
- `npm run dev` para trabajar localmente.
- `npm run build` para generar `dist/`.
- `npm run preview` para revisar la compilación.

Durante la entrega, la compilación está disponible en http://127.0.0.1:4173/ y el desarrollo en http://127.0.0.1:5175/. Estos servidores duran mientras permanezcan sus procesos activos.

## Arquitectura

- `src/data.js`: perfil, contacto y cinco proyectos; descripciones, tecnologías, funciones, decisiones, galerías y enlaces.
- `src/App.jsx`: navegación, menú móvil y apertura de fichas.
- `src/Indice2.jsx`: secciones del diseño aprobado y componentes de proyectos reutilizables.
- `src/ProjectDialog.jsx`: ficha accesible con necesidad, solución, funciones, decisiones y galería.
- `src/base.css`: estilos base, cabecera, pie y adaptación móvil.
- `src/indice2.css`: identidad editorial aprobada y estilos de contenido y fichas.
- `src/main.jsx`: entrada de React, fuentes locales y estilos.
- `public/proyectos/`: veinte capturas WebP, cuatro por proyecto, y diez variantes de portada para tarjetas adaptables.
- `public/cv/`: espacio para el futuro documento; establecer `profile.cv` con una ruta real para habilitar sus enlaces.
- `public/favicon.svg` e `index.html`: favicon, título, descripción y metadatos sociales, sin dominio supuesto.
- `respaldos/etapa-prototipos/`: código e HTML independiente de los prototipos; fuera de la entrada y compilación de producción.
- `contenido-preparado/`: documentación original y capturas de contenido revisadas.
- `capturas-finales/`: evidencia visual del resultado y revisiones.

## Verificaciones realizadas

Compilación de producción correcta. Inspección en navegador a 320, 390, 768, 1024, 1440 y 1920 px: sin desbordamiento horizontal. Se verificaron las cinco fichas, el menú móvil, las anclas de secciones, los destinos de correo y enlaces profesionales, los dos destinos públicos comerciales y la ausencia de enlaces de demo inexistentes y controles de CV vacíos. Los enlaces externos no envían mensajes ni realizan pedidos.

Se comprobó cierre con Escape y devolución del foco; se corrigió el centrado del diálogo y el ciclo de Tab dentro de la ficha. Foco visible y preferencia de movimiento reducido contemplados. No se trata de una auditoría exhaustiva con lectores de pantalla.

Consola de la compilación revisada sin errores ni advertencias. Se verificó la carga de las cinco capturas de portada y de la galería móvil de Miga. Las capturas tienen dimensiones reservadas; la primera portada se precarga y el resto usa carga diferida. Se inspeccionó el resultado completo de escritorio y móvil, las fichas y el conjunto de los veinte recursos.

## Capturas corregidas

Ángeles: portada móvil desde el inicio. Anthalis: portada móvil y catálogo de escritorio con productos cargados. Miga: portada y catálogo de escritorio y móvil con fondos y productos cargados. Alba: catálogo de escritorio y móvil con imágenes cargadas y encuadre de producto. Veta: archivos existentes conservados tras revisión visual. Se comprobó la carga de fuentes e imágenes visibles al tomar las nuevas capturas. El motor de captura entrega el área útil del navegador, por lo que algunas imágenes tienen dimensiones menores que la ventana de referencia; no se estiraron.

## Auditoría final

Consultar [el informe final](auditoria-final/INFORME.md): correcciones, resultados reales de Lighthouse, pruebas manuales, límites y capturas. Los informes HTML y JSON se conservan en `auditoria-final/`, fuera de producción.

Las fichas tienen enlaces `#proyecto/ID`, conservan el proyecto al recargar y responden a Atrás/Adelante. Los controles anterior/siguiente sustituyen el proyecto de la misma entrada de historial. El cierre devuelve el foco al enlace de origen; una entrada directa lo devuelve a la tarjeta del proyecto. No hay router adicional ni backend.

La precarga de la primera portada está en `index.html`; si cambia el primer proyecto comercial, actualizar ese enlace y su `imagesrcset` para mantenerlos sincronizados con `src/data.js`. Las variantes de 480 y 800 px están en `public/proyectos/`; las galerías usan las capturas originales.

## Cloudflare Pages

- Comando de compilación: `npm run build`.
- Directorio de salida: `dist`.
- Publicar exclusivamente esa salida estática, no la raíz del repositorio ni los respaldos.
- Las fichas utilizan fragmentos del URL y no requieren redirecciones especiales del servidor.
- Sitio publicado: https://portafolio-bryanmotta.pages.dev/. La vista previa local puede iniciarse con `npm run preview`.

## Antes de publicar

El usuario confirmó el permiso de exhibición de marcas y capturas comerciales y proporcionó la dirección publicada. No se detectaron bloqueos técnicos en el alcance probado.

El CV, los enlaces de demos, un dominio propio y la imagen social pueden incorporarse después. Canonical, og:url y sitemap ya utilizan la URL pública confirmada. Las fichas son vistas de una SPA y no tienen HTML o imagen social independientes.

Las fuentes de las fotografías de los demos están documentadas en sus archivos originales `docs/FOTOGRAFIAS.md`. La revisión no constituye una auditoría legal de todas las fotografías. Las fichas de las florerías conservan la aclaración sobre imágenes referenciales recreadas con IA.

Los cinco proyectos originales se mantuvieron sin modificaciones, commits ni publicaciones. No se añadieron dependencias a la aplicación en la auditoría; se retiró Space Grotesk por no utilizarse.

## Dirección pública confirmada

https://portafolio-bryanmotta.pages.dev/

Se verificaron en navegador la carga de las cinco portadas y la apertura, recarga y cierre de las cinco fichas, sin errores ni advertencias en consola. Se incorporaron localmente canonical, og:url y sitemap.xml con esta dirección. El mapa incluye la portada: las fichas por fragmento no son páginas independientes para indexación. Estos ajustes requieren subir los cambios al repositorio conectado para aparecer en producción.
