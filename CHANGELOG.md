# Changelog

Registro cronológico de cambios relevantes al proyecto. Complementa a `PROYECTO.md`
(que lleva el checklist de qué falta) — este archivo responde qué cambió y cuándo.

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/).

## 2026-12-05 — Raúl (Claude Sonnet 5.5) (166)

### Cambiado — Promociones con la pieza 4:5 de redes y primera promoción real

- La imagen de la promoción se muestra **completa, con su propia proporción** (antes se recortaba a cuadrado). Lo normal es 4:5, la misma pieza de redes. En computadora no pasa de 700 px de alto (4:5 = 560 × 700) y el formulario ocupa el resto.
- La **descripción** de la promoción es ahora el texto alternativo de la imagen, y el origen del formulario es el slug (`promociones-enero-2027`, sin el prefijo `promocion-`).
- **Publicada en Sanity** "Promociones enero 2027" (vigente al 31 de enero de 2027, sin modelo). Convención: una ficha por mes, título con mes y año.
- Se retiraron la promoción de muestra del código y su imagen. Sin promoción vigente, la página muestra el mensaje de siempre.

## 2026-12-05 — Raúl (Claude Sonnet 5.5) (165)

### Quitado — Acciones de servicio

- Se **omite la sección** (decisión de Raúl): todavía no hay información relevante para crearla.
- Sale del grupo Postventa del menú (escritorio y móvil) y del pie de página. Se borraron su página provisional (`/postventa/acciones-de-servicio`) y `components/ui/SeccionProvisional.tsx`, que solo usaba esa página. Quedan en el historial de git si se retoma.

## 2026-12-05 — Raúl (Claude Sonnet 5.5) (164)

### Agregado — foto de encabezado en los formularios

- Cotización, Prueba de manejo y Cita de servicio pueden llevar una **foto oscura detrás del título**. En las dos primeras la tarjeta del formulario se monta sobre la foto y empieza a la misma altura que antes; en Cita de servicio la foto va solo detrás del título y los botones, el horario y la lista siguen sobre blanco.
- Campos nuevos en el Studio, pestaña **"Foto del encabezado"** de cada página: escritorio (1920 × 420) y móvil (1200 × 900). Se necesitan las dos; si falta una, el encabezado queda blanco.
- Las seis fotos ya están cargadas y publicadas.
- La foto de móvil es además la **imagen para compartir** de esas tres páginas, recortada desde abajo (`recorteAbajo` en `lib/seo.ts`).
- Las fotos del futuro formulario de Financiamiento quedaron listas en la carpeta local `Formularios/Financiamiento/`.

## 2026-12-05 — Raúl (Claude Sonnet 5.5) (163)

### Agregado — nueva página de Inicio

- Inicio reemplaza a la portada provisional: carrusel de campañas (de 1 a 4), cuatro accesos (Cotizar, Prueba de manejo, Cita de servicio, Planes), bienvenida ("Pasión por servir"), cuatro modelos al azar, franja negra con Planes, Servicio y refacciones y Comonuevos, y reseñas de Google. Sin bloque de mapa (probado y descartado).
- Documento nuevo en el Studio: **"Página: Inicio"** (imágenes de portada, textos, fotos opcionales, descripción, imagen para compartir y noindex). Ya está cargado y publicado.
- Componente `Carrusel` (se podrá reutilizar en Promociones).
- Los modelos se sortean solos al regenerarse la página (máximo cada hora), sin Gazoo Racing: un sedán o hatchback, dos SUV y una pickup. El campo "¿Mostrar en homepage?" queda oculto porque ya no se usa.
- Reseñas: widget de GHL en carrusel, cargado solo al acercarse a la sección; se recortan los vacíos que trae arriba y abajo.
- **Pendiente antes del lanzamiento:** las 4 imágenes de portada son de muestra (campañas del Toyotathon ya vencidas).

### Agregado — créditos en el pie de página (en todas las páginas)

- "Una agencia de" + logo de **Grupo Alonso Concesionarios**, sin enlace.
- "Sitio desarrollado por" + logo de **Molécula**, con enlace a `http://agenciamolecula.com/` (se usa `http` porque su certificado `https` está autofirmado).

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (162)

### Documentado — fase 1 cerrada sin cambios de código; sigue Inicio

- Medido el consumo de imágenes: 343 fotos por el optimizador de Vercel (unas 3,300 versiones posibles contra 5,000 al mes) y 0.6 GB de transferencia en Sanity en el último mes. **No se cambia cómo se sirven las imágenes.**
- La cuenta de Vercel es **Hobby**, que no permite uso comercial: el paso a **Pro** queda anotado en el lanzamiento.
- Sigue la fase 2, empezando por **Inicio**.

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (161)

### Documentado — Promociones con varias imágenes, Grand Highlander y precios de servicio

- Solo documentación, en la lista única de pendientes: Promociones debe aceptar una o varias imágenes (con carrusel y botones cuando haya más de una); se agrega el modelo **Grand Highlander**, que debe publicarse antes de terminar el sitio; los precios de servicio nuevos llegarán un par de días antes de fin de año.

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (160)

### Documentado — lista única de pendientes en orden de trabajo

- Solo documentación. El checklist de Raúl y los pendientes ya anotados quedan en una sola lista por fases en `PROYECTO.md` (y su copia en Obsidian): base técnica, páginas, formularios listos para conectar, conexiones, medición, revisión final y lanzamiento.
- Acordado: los envíos van a **GHL** (Beto configura únicamente esas conexiones) y Financiamiento a **Salesforce**; el sitio actual en `toyotacuautitlan.com.mx` es temporal, ya no es WordPress y al final solo se redirecciona.

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (159)

### Cambiado — Teléfono del aviso de privacidad

- En las tres menciones del aviso, 55 5870 6655 pasa a ser el de **Atención a clientes: 55 5870 6690 ext. 1004 y 1011** (en Sanity y en el respaldo `lib/aviso-privacidad.ts`). El resto del texto legal no se tocó. El teléfono general del sitio sigue igual.
- Raúl confirmó que en el WhatsApp de Servicio (55 1291 6207) **sí se agendan citas**: pendiente cerrado.

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (158)

### Documentado — cierre del 4 de diciembre

- Solo documentación. Lista de pendientes puesta al día en `PROYECTO.md` (y su copia en Obsidian): Cita de servicio quedó hecha y verificada en producción; nada en curso. Se anotan: confirmar las citas por WhatsApp, probar en Safari / iPhone y el teléfono que cita el aviso de privacidad.

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (157)

### Cambiado — Cita de servicio rehecha en `/postventa/cita-de-servicio`

- **Dirección nueva**, con redirección desde `/cita-de-servicio`. Vuelve al menú (Postventa) y los tres botones de cita de Precios de servicio ya llevan a ella (con `origen`).
- **Arriba:** las tres formas de agendar (teléfono, WhatsApp o formulario), botones de Servicio con el horario de citas (salen del directorio de "Página: Contacto") y lo que ofrece el taller: en escritorio en dos columnas separadas por una línea; en celular, en una barra que se despliega.
- **Formulario:** modelo (los 24 y "Otro"), año (2027 a 2002), kilometraje opcional, tipo de servicio (9 opciones), casilla de valet y el mismo bloque "Tus datos" de Cotización. Sin fecha ni horario. **Todavía no envía datos** (muestra).
- Se eliminan la muestra anterior ("¡Cita agendada!", fecha preferida, horario inventado) y la ruta `/api/cita`.
- Lista del taller: "Seguimiento con historial", "Estética con nanotecnología" y sin "Venta de refacciones". Textos nuevos editables en Sanity ("Página: Cita de servicio"); se quita el campo "Línea bajo el título".

### Cambiado — Formularios

- Campos compartidos en `components/forms/campos.tsx` y `lib/validations/comun.ts` (Cotización y Prueba de manejo se generan igual que antes).
- **Corregido:** en Cotización y Prueba de manejo, los avisos de versión, "cuándo" y "horario" salían solo después de llenar todo lo demás; ahora salen juntos.
- **Desplegables:** flecha propia a 16 px del borde en todos (Cita, Cotización, Prueba de manejo y Promociones).

## 2026-12-04 — Raúl (Claude Sonnet 5.5) (156)

### Agregado — Atención a clientes y tarjetas completas en Aviso a clientes

- **Contacto:** tarjeta nueva de **Atención a clientes** (55 5870 6690 ext. 1004 y 1011, WhatsApp 55 2952 9631, mismo horario que Ventas), primera del directorio y a todo lo ancho, con una frase propia (campo nuevo "Frase de la tarjeta"). Las extensiones son las mismas de Seminuevos / Comonuevos porque contestan las mismas personas.
- **Aviso a clientes:** las tarjetas de solo WhatsApp y Recepción pasan a ser las tarjetas completas de Ventas, Servicio y Atención a clientes, leídas del directorio de Contacto. Servicio muestra ahí solo el horario de citas (Contacto conserva citas y taller). De 880 a 1279 px van una por renglón.
- **Textos:** "Cualquier sitio web, perfil o número que no esté publicado en este sitio podría ser fraudulento", enlace "Consulta todos los números oficiales en Contacto" e introducción con "canales y datos de pago oficiales".

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (155)

### Documentado — traspaso al cierre del 3 de diciembre

- Solo documentación. Lista de pendientes puesta al día en `PROYECTO.md` (y su copia en Obsidian): sigue **Cita de servicio**; el aviso de privacidad queda en revisión legal. Nota nueva `seccion-aviso-de-privacidad.md` en Obsidian.
- El texto del aviso se cargó en Sanity y se verificó en producción (página y enlaces).

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (154)

### Agregado — Aviso de privacidad

- Página `/aviso-de-privacidad` con el texto que entregó la agencia, editable en Sanity ("Página: Aviso de privacidad"; respaldo en `lib/aviso-privacidad.ts`). Ajustes aprobados al texto: el párrafo del apartado II sin comillas ni paréntesis de plantilla, y "Aviso de Privacidad de Toyota México" enlazado a https://www.toyota.mx/ayuda/aviso-de-privacidad/.
- Enlazado en el pie, Cotización, Prueba de manejo, Promociones y Cita de servicio (muestra). En los formularios abre en otra pestaña para no perder lo escrito. En Configuración, "dirección del enlace" vacía = esta página.
- Decisión de Raúl: **no** se agrega apartado de cookies ni de medición.

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (153)

### Contenido — alcance de la garantía de refacciones

- El punto "Garantía de 1 año" de Refacciones ahora dice que cubre **defectos de material o fabricación** (dato confirmado por la agencia vía Raúl). Publicado en Sanity.
- El ícono de entrega no requiere licencia (confirmado). Se cierran los dos pendientes del 152.

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (152)

### Cambiado — Refacciones: tarjeta de contacto con horario, entrega a domicilio y garantía

- "Cotiza tus refacciones" queda como el cierre de Seguros: texto a la izquierda y la tarjeta del área (horario, teléfono con extensiones y WhatsApp, del directorio de "Página: Contacto") a la derecha. Sustituye a las dos tarjetas por canal.
- **Entrega a domicilio** ("Pregunta a tu asesor si aplica para tu pedido.") con ícono nuevo `entrega`.
- **Garantía de 1 año** como primer punto de "Por qué elegir refacciones originales", en lugar de "Durabilidad y respaldo".
- Sanity: campos nuevos `contactoTexto`, `entregaTitulo`, `entregaTexto`; se quitó `canales`. Respaldo con `lib/textos.ts`.

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (151)

### Corregido — Refacciones: la línea de extensiones ya no se pega al botón

- En `/postventa/refacciones`, "También Ext. 3002 y 3003" quedaba encima del borde del botón de teléfono. Esa línea sube 4 px (`BotonContacto`) y necesita que su contenedor tenga `flex flex-col gap-3`, como en la tarjeta de Contacto. Ahora queda a 8 px en escritorio y celular.

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (150)

### Cambiado — "Horario" se lee como subtítulo en las tarjetas de contacto

- En la tarjeta de área, "Horario" tenía el mismo tamaño que los días y se perdía. Ahora es una etiqueta pequeña en mayúsculas (12 px, semibold, gris, letras espaciadas). Aplica en Contacto, Seguros y Comonuevos, que comparten `components/contacto/TarjetaDepartamento.tsx`.
- `SISTEMA-DE-DISENO.md` (y espejo de Obsidian): regla anotada y corregida la nota vieja de extensiones de muestra `000`.

## 2026-12-03 — Raúl (Claude Sonnet 5.5) (149)

### Documentado — reglas de fotos por versión y lista única de pendientes

- **Solo documentación.** En `PROYECTO.md` (y su espejo de Obsidian) hay un bloque nuevo **"Pendientes vigentes al 3 de diciembre de 2026"** (única lista al día, revisada contra el código y Sanity) y **"Reglas al cambiar contenido en el Studio"**.
- Guía de imágenes (Obsidian, `guia-imagenes-por-modelo.md`): foto de versión recortada sobre blanco, 800 × 450, sin recorte del Studio; se reutiliza sola en Cotización y Prueba de manejo; en modelos con dos motorizaciones se cambia en los dos documentos. Verificado: las 61 fotos de versión publicadas miden 800 × 450 con fondo blanco.

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (148)

### Cambiado — "Sin prueba de manejo" se controla desde Sanity

- Cada modelo tiene el interruptor **"Sin prueba de manejo"** (campo `sinPruebaManejo`, apagado por defecto). Activado: sale de la lista de Prueba de manejo, sus versiones no muestran "Manéjalo" y en Cotización no se ofrece la casilla; se sigue cotizando y el resto del sitio no cambia. Lógica en `lib/prueba-manejo.ts`.
- **Reemplaza la regla por categoría** del CHANGELOG 147. Activado en **GR Yaris y GR Corolla** (en Sanity, antes de subir el código, para que no reaparecieran).
- **Ojo:** un modelo nuevo sin auto de prueba (por ejemplo otro GR) hay que marcarlo a mano.
- Subido y verificado en producción el 2 de diciembre de 2026.

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (147)

### Cambiado — los modelos Gazoo Racing no ofrecen prueba de manejo

- La agencia no tiene autos de prueba GR (GR Yaris y GR Corolla). **Regla por categoría** (`tienePruebaDeManejo` en `lib/categorias.ts`: todo lo de "Toyota Gazoo Racing"): no aparecen en la lista de Prueba de manejo (22 modelos), sus tarjetas de versión no muestran "Manéjalo" y en Cotización se oculta la casilla de prueba al elegirlos (siguen cotizándose). Los demás modelos no cambian. Un GR nuevo queda excluido solo; si llega un auto de prueba GR, el cambio es de código.
- Subido y verificado en producción el 2 de diciembre de 2026.

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (146)

### Añadido — aviso sobre el auto de prueba, editable en Sanity

- Texto: "El auto de prueba está sujeto a disponibilidad. Tu asesor te confirmará el modelo y la hora, o te propondrá una opción similar." En **Prueba de manejo** va bajo la lista de modelos y en **Cotización** al marcar la casilla de prueba. Los autos de prueba cambian cada mes, por eso no se filtra la lista ni se marcan modelos.
- Campo nuevo `avisoAuto` en "Página: Prueba de manejo" (lo usan las dos páginas), con respaldo en `lib/textos.ts`.

### Corregido — datos personales en los registros del servidor

- Las rutas de las muestras escribían nombre, teléfono y correo en los registros de Vercel al enviar un formulario. **`/api/cotizacion` se eliminó** (el formulario nuevo no la usa) y **`/api/cita` ya no escribe los datos** (solo valida).
- **Pendiente:** la muestra de Cita de servicio sigue mostrando "¡Cita agendada!" aunque no envía nada; se corrige al rehacer esa página.
- Subido, campo llenado en Sanity y verificado en producción (aviso visible, `/api/cotizacion` responde 404).

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (145)

### Cambiado — Cotización y Prueba de manejo: un solo formulario con dos puertas

- **`/cotizacion` rediseñada** (antes era una muestra) y **`/prueba-de-manejo` nueva**, con el mismo componente (`components/forms/SolicitudBloque.tsx` y `PaginaSolicitud.tsx`): título y frase de entrada centrados y una sola tarjeta. Arriba, la franja gris con foto, modelo, línea roja corta, versión en negro y semibold, precio y leyenda de precios; debajo Modelo y Versión; luego "Tus datos" y "Enviar". Sin teléfono ni WhatsApp dentro de la página: el formulario es el único contacto.
- **Campos:** Nombre(s), apellidos paterno y materno, teléfono (10 dígitos), email, forma de contacto (Teléfono, Email, WhatsApp), modelo y versión. Modelos en orden alfabético, versiones y precios de Sanity.
- **Versión** obligatoria, con la opción **"Aún no lo sé, quiero asesoría"** (muestra el precio "desde" del modelo).
- **Casilla "También quiero una prueba de manejo"** en Cotización: despliega "¿Cuándo?" (Lo más pronto posible, La próxima semana, En 15 días) y "Horario" (Mañana, Mediodía, Tarde). Prueba de manejo pide esos dos campos y no pide versión ni muestra precio.
- **"Cotízalo"** lleva a Cotización con modelo y versión preseleccionados y **"Manéjalo"** a Prueba de manejo con el modelo (antes iban a `#`). Los botones "Solicitar Cotización" del modelo ya llevaban al formulario; ahora todos mandan `origen` (de qué botón vino). Identificador de versión en la dirección: `lib/slug.ts`.
- **Pie de página:** "Prueba de manejo" en la columna Compra.
- **Textos editables en Sanity:** documentos nuevos "Página: Cotización" y "Página: Prueba de manejo" (título, frase de entrada, descripción para Google, imagen para compartir y noindex), con respaldo en `lib/textos.ts`.
- Se quitaron de la página anterior los emojis, un horario inventado y la promesa de "menos de 24 horas".
- **Pendiente:** el formulario **todavía no envía datos** (falta definir correo, CRM o ambos), la página de confirmación con folio (`/cotizacion/gracias`, `/prueba-de-manejo/gracias`), el aviso de privacidad y confirmar con la agencia si hay auto de prueba de todos los modelos. La ruta `/api/cotizacion` (de la muestra anterior) ya no se usa y escribe los datos en los registros del servidor: corregirla o quitarla al conectar el envío.
- **Subido y cargado en Sanity el 2 de diciembre de 2026** con el visto bueno de Raúl y **verificado en producción**: las 89 tarjetas "Cotízalo" preseleccionan modelo y versión, "Manéjalo" lleva a Prueba de manejo en los 24 modelos y las dos páginas no tienen teléfono ni WhatsApp dentro.

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (144)

### Cambiado — cierre de Comonuevos con contacto y catálogo de seminuevos en Mercado Libre

- **Cierre de Comonuevos como el de Seguros:** título "¿Quieres comprar un Comonuevo o vender tu Toyota?", párrafo de invitación a la izquierda y, a la derecha, la tarjeta de contacto del área (horario y teléfono con extensiones, del directorio de "Página: Contacto"; el WhatsApp aparecerá cuando se capture ahí). Sustituye las tarjetas "Compra un Comonuevo" y "Vende tu Toyota" con sus botones sin destino.
- **Textos editables:** campo nuevo `cierreTexto` en "Página: Comonuevos"; sale del esquema `acciones`.
- **Tarjeta del directorio renombrada** a "Seminuevos / Comonuevos" (Contacto y Comonuevos dicen lo mismo).
- **Menú Seminuevos y pie:** primero **Catálogo** (enlace externo a la tienda de Mercado Libre, `https://www.mercadolibre.com.mx/pagina/toyotacuautitln`, con ↗ y pestaña nueva) y debajo **Comonuevos**. La dirección vive en `lib/enlaces.ts`. Los desplegables de grupo (escritorio y móvil) ahora admiten enlaces externos.
- **Se eliminó la página provisional `/seminuevos/catalogo`;** redirige (temporal, 307) a Mercado Libre desde `next.config.ts`.
- **Subido y cargado en Sanity el 2 de diciembre de 2026** con el visto bueno de Raúl y **verificado en producción** (título, párrafo, tarjeta, nombre en Contacto, enlace a Mercado Libre y redirección 307).

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (143)

### Añadido — teléfonos, extensiones, WhatsApp y horarios reales de las áreas

- **Directorio de Contacto, 6 tarjetas** con los datos que dio Raúl: Ventas (55 5870 6655 Ext. 5001; WhatsApp 55 3672 8897; L-V 9-19, Sáb 9-14), Servicio (Citas 55 4584 4859, WhatsApp 55 1291 6207; horarios de Citas L-V 8-19, Sáb 8-13 y de Taller L-V 7-19, Sáb 8-13), Hojalatería y pintura (55 5870 6690 Ext. 2011, 2012 y 2013; WhatsApp 55 6453 8743; horario del Taller), Refacciones (55 5870 6655 Ext. 3001, 3002 y 3003; WhatsApp 55 9163 4971; L-V 9-19, Sáb 8-13), Seguros (55 5870 6655 Ext. 4005 y 6009; WhatsApp de Ventas; L-V 9-19, Sáb 9-14) y Seminuevos (Comonuevos) (55 5870 6690 Ext. 1004 y 1011; sin WhatsApp todavía; L-V 9-19, Sáb 9-17, Dom 11-17).
- **WhatsApp de Servicio en "Configuración del sitio": 55 4584 4859 -> 55 1291 6207** (el 4584 4859 pasa a ser el teléfono de Citas). Cambia solo el menú y el Aviso a clientes.
- Horarios que estaban mal: Ventas tenía sábado 9-17 y domingo (eran de Seminuevos); Taller sábado desde las 7; Citas desde las 9; Refacciones desde las 8.

### Cambiado — una sola fuente para los contactos de cada área

- El directorio de "Página: Contacto" admite **teléfono propio** del área y **varias extensiones** (`telefonoPropio`, `extensiones`; el campo anterior `extension` se sigue leyendo si `extensiones` está vacío). El botón marca la primera extensión y las demás se muestran debajo ("También Ext. ...").
- Nuevo `components/contacto/TarjetaDepartamento.tsx` (la misma tarjeta en Contacto y en el cierre de Seguros) y `contactoDeDepartamento` / `departamentoPorClave` en `lib/contacto.ts`.
- **Seguros:** se quitó el botón de cierre "Cotiza tu seguro" (sin destino) y va la tarjeta de contacto de Seguros; salen del esquema `cierreBoton` y `cierreEnlace`.
- **Refacciones:** sus tarjetas toman teléfono, extensiones y WhatsApp del directorio (sale del esquema `canales[].numero`; antes tenía el marcador 55 0000 0000). Sin WhatsApp en el directorio, la tarjeta de WhatsApp se oculta.
- **Ojo:** Seguros y Refacciones buscan su área por la clave (`_key`) de la tarjeta del directorio (`seguros`, `refacciones`): editarlas, no borrarlas ni recrearlas.
- **Comonuevos NO se tocó** (Raúl lo trabajará después); su tarjeta ya está en el directorio con la clave `comonuevos`.
- **Pendiente:** probar las extensiones con el conmutador real desde un iPhone y un Android.
- **Subido y cargado en Sanity el 2 de diciembre de 2026** con el visto bueno de Raúl (primero el código, después los datos) y **verificado en producción** enlace por enlace (llamadas y WhatsApp de las 6 áreas, Refacciones, Seguros, Aviso a clientes y menú). Comonuevos sigue igual que antes.

## 2026-12-02 — Raúl (Claude Sonnet 5.5) (142)

### Añadido — servicios del taller en la Cita de servicio, editables en Sanity

- **Lista de servicios del taller** (`/cita-de-servicio`, caja "Nuestro taller ofrece:"): ahora son los **10 que compartió la agencia** (Mantenimientos kilometrados, Servicio de garantía, Reparaciones en general, **Hojalatería y pintura** —confirmada por Raúl el mismo día—, Diagnóstico, Servicio de valet, Seguimiento con historial de unidades, Afinaciones, Estética premium con nanotecnología, Venta de refacciones). Salieron los de muestra que nadie confirmó (Asistencia 24/7 en ruta, Mantenimiento preventivo, Diagnóstico computarizado).
- **Documento nuevo "Página: Cita de servicio"** (`sanity/schemaTypes/paginaCitaServicioType.ts`, documento único, listado en `sanity/structure.ts`): pestañas "Textos de la página" (título y línea de apoyo), "Servicios del taller" (título y lista, uno por renglón) y "Google y compartir" (descripción, imagen para compartir y noindex, como toda página nueva). Cada campo vacío usa el respaldo de `lib/textos.ts` (`TEXTOS_CITA` y `SERVICIOS_TALLER`); una lista vacía usa los 10 de siempre. Consulta `getPaginaCitaServicio` en `lib/sanity/queries.ts`; la página lee el documento y usa `metadataPagina`.
- **Cargado en Sanity el 2 de diciembre de 2026** con autorización de Raúl: textos y los 10 servicios.
- **Pendiente anotado:** el formulario sigue siendo de muestra y no se tocó. Al revisar los formularios hay que alinear el menú "Tipo de servicio" (hoy incluye "Colisión / Hojalatería" y no tiene Valet, Afinaciones, etc.) con la lista de servicios.

## 2026-12-01 — Raúl (Claude Sonnet 5.5) (141)

### Corregido — precios de 9 documentos alineados con toyota.mx (solo Sanity, sin cambio de código)

- **Revisión de precios (1 dic 2026):** comparados los 24 modelos de Sanity (publicado) contra las 26 páginas de toyota.mx. **15 coincidían**; en **9 documentos** toyota.mx había subido precios y se corrigieron (39 valores, publicado directo con un guion de la CLI de Sanity que aborta si hay borradores; verificado después contra Sanity y contra el sitio en producción).
- **Avanza:** LE MT $376,900 (antes $367,300, desde) y XLE CVT $412,100 (antes $400,200).
- **Corolla Cross y Corolla Cross HEV** (mismas 4 tarjetas en los dos): LE $554,300 (antes $547,000; "desde" del Cross), XLE $625,200 (antes $617,900), SE HEV $642,600 (antes $631,900; "desde" del HEV), XSE HEV $695,600 (antes $684,900).
- **4Runner HEV:** Limited $1,267,000 (antes $1,251,700, desde) y TRD Pro $1,410,300 (antes $1,395,300).
- **Sequoia HEV:** Limited 2WD $1,821,200 (antes $1,735,000, desde) y Platinum 4WD $1,960,000 (antes $1,901,100).
- **Tacoma y Tacoma HEV** (mismas 7 tarjetas): SR 4x2 $790,700 (antes $779,500; "desde" de Tacoma), SR 4x4 $860,700, TRD Sport 4x2 $928,200, TRD Sport 4x4 $998,200, TRD Off Road $1,140,300, TRD Sport Premium HEV $1,184,600 (antes $1,167,500; "desde" de Tacoma HEV), TRD PRO HEV $1,392,200.
- **Tundra HEV:** Platinum HEV $1,715,900 (antes $1,660,500) y TRD PRO HEV $1,750,900 (antes $1,695,400); Limited y TRD Off Road sin cambio.
- **GR Yaris:** Aero Performance Package $906,200 (antes $898,200).
- El orden por precio del menú, el catálogo y "Modelos similares" no cambia.

### Decisión — los precios viven solo en Sanity

- Por decisión de Raúl se **quitaron los precios de los 24 `JSON Modelos/*.json`** (`precioDesde`, `versiones[].precio` y la nota `_nota_precios_actualizados`) y la **columna de precio de `catalogo-de-modelos.md` en Obsidian** (carpetas fuera de git). El README de `JSON Modelos/` lo explica; un modelo nuevo puede llevar precio mientras se revisa y se borra al cargarlo. Quedan montos sueltos dentro de frases de notas históricas, a propósito.
- **A partir de ahora una corrección de precios toca solo Sanity y este CHANGELOG.** Toyota sube precios sin avisar: repetir la revisión de vez en cuando (método en la memoria `reference_revision_de_precios_toyota_mx`).

## 2026-11-22 — Raúl (Claude Sonnet 5.5) (140)

### Añadido — barra de aviso arriba de todo el sitio

- **Barra negra y delgada** (`components/layout/BarraAviso.tsx`) arriba del menú, en todas las páginas: ícono de precaución rojo (triángulo con exclamación), **Aviso importante** · Nuestros canales oficiales, flecha roja. **Toda la barra es un enlace** a `/aviso-clientes`. No es fija (se va con el scroll). Se oculta en la propia página del aviso y en el Studio. Un solo renglón de 40 px también en móvil.
- **Editable en Sanity**: Configuración del sitio, pestaña nueva **"Barra de aviso"**: interruptor "Mostrar la barra de aviso", primeras palabras en negrita, texto y destino. Cada campo vacío usa el texto de siempre (`lib/aviso-clientes.ts`, `TEXTOS_BARRA_AVISO`). **El interruptor se considera encendido mientras nadie lo apague** (solo un "apagado" explícito la quita): la barra sale encendida desde este deploy, por decisión de Raúl.
- Ícono de precaución con trazos de Feather Icons (MIT), trazo de 2 (el de 1.0 de la familia `HighlightIcon` se perdía a 22 px sobre negro). Fondo `bg-toyota-dark` (#000).

### Cambiado — el menú pasa de `fixed` a `sticky`

- **Por qué:** un menú `fixed` se saca del flujo y queda pegado al borde de la pantalla, así que una barra puesta antes quedaba tapada. Con `sticky` el menú ocupa su lugar debajo de la barra al cargar y se pega al borde al bajar; sin JavaScript que siga el scroll.
- `components/layout/Navbar.tsx`: la cabecera es `sticky top-0`; el desplegable de Modelos pasó de `fixed ... top-16` a `absolute ... top-full` (anclado a la cabecera); el menú móvil a pantalla completa sigue siendo `fixed` pero su borde superior se mide al abrirlo (`headerRef` + `menuTop`), porque la barra puede o no verse. `app/layout.tsx`: la barra va antes del menú y `<main>` perdió el relleno de 64/80 px que compensaba el menú fijo.
- **Verificado en local (escritorio 1440 y móvil 375):** posiciones con la barra visible, a medio scroll y con la página bajada; mega menú, desplegables de grupo y menú móvil; cambio de página desde páginas bajadas y desde el pie (aterriza arriba con la barra visible; el título de la categoría queda bajo el menú); saltos a `#secciones` iguales que antes (el margen del ancla no cambió).
- **Limitación menor conocida:** si el menú móvil se abre mientras la página aún se desplaza por inercia, puede quedar un hueco de pocos píxeles arriba.

## 2026-11-21 — Raúl (Claude Sonnet 5.5) (139)

### Documentado — estado al cierre del 21 de noviembre de 2026

- **Solo documentación** (`PROYECTO.md`): bloque nuevo "ESTADO AL CIERRE DEL 21 DE NOVIEMBRE DE 2026" al inicio de la sección "Pendiente", con dónde está todo (`main` en `f504f9d`, Sanity al día, sin trabajo a medias), qué se hizo en las entradas 137 y 138, los pendientes en orden de prioridad, las reglas vigentes de redacción, diseño, contenido y datos, los archivos clave y las trampas de herramientas (subida con `gh`, escritura en Sanity con guion temporal, navegador integrado). También se marcó como subido lo que decían las notas como "solo local" y se actualizaron `CLAUDE.md` (carpeta `Secciones/AvisoClientes/`) y su espejo en Obsidian.
- **Sin cambios de código ni de contenido en Sanity.**

## 2026-11-21 — Raúl (Claude Sonnet 5.5) (138)

### Añadido — sección "Aviso a clientes" (`/aviso-clientes`) contra el fraude por suplantación de la agencia

- **Página nueva** (`app/aviso-clientes/page.tsx`), que reemplaza a "Aviso Clientes" del sitio anterior y **conserva su dirección** para no romper enlaces ni códigos QR de la campaña. Estructura (la misma de las demás secciones): portada con la asesora en la recepción de la agencia (escritorio 1920 × 680 y móvil 1600 × 1200, con texto alternativo), introducción con frase en negrita ("Estamos contigo cuidando tu seguridad."), **franja oscura con tres consejos** (pagar solo a la cuenta oficial, verificar con la agencia, preguntar ante la duda; tres columnas como en el sitio anterior), **canales oficiales** (tarjetas con el botón de contacto de siempre: WhatsApp de Ventas y de Servicio y teléfono de Recepción; redes sociales y sitio web oficial `toyotacuautitlan.com.mx`, confirmado por Raúl) y **datos de pago** (razón social, banco, RFC, cuenta y CLABE de 18 dígitos juntos, en una tarjeta de dos columnas junto al aviso "No deposites a cuentas enviadas por llamadas o mensajes no verificados").
- **Decisiones de Raúl tras verla en pantalla:** la franja oscura es la de los consejos y no la de pago; los datos de pago en dos columnas y no en una larga; **sin botón "Copiar"** (un clic sobre el dato lo selecciona completo); **sin franja roja final de reportes**, porque recepción no tiene un proceso definido para recibirlos, y por lo mismo **ningún texto pide "reportar"**; íconos: se quedan los actuales de la familia.
- **Textos y datos en Sanity** ("Página: Aviso a clientes", documento nuevo `paginaAvisoClientes`, `sanity/schemaTypes/paginaAvisoClientesType.ts`): cada campo vacío usa el texto de siempre (`lib/aviso-clientes.ts`). Los números de contacto y las redes salen de "Configuración del sitio", así que no pueden diferir del pie ni de Contacto. **Los datos bancarios viven solo en Sanity** (nunca en el código; se cargaron con autorización de Raúl, copiados del sitio anterior tras validar el dígito de control de la CLABE, que la cuenta coincide con ella y el formato del RFC). Sin datos de Sanity, la página dice que se publicarán; en `next dev` se ven datos de muestra (ceros), que nunca salen en producción. Falta, cuando alguien los confirme, la fecha de verificación ("Datos verificados al…").
- **Entradas a la página:** enlace "Aviso a clientes" en la barra legal del pie (junto al aviso de privacidad) y una línea en la introducción de Contacto.

### Cambiado — la imagen para compartir de cada sección se arma sola desde su portada

- Hasta hoy ninguna página tenía imagen para compartir propia: todas usaban la fachada (los modelos, la foto de su tarjeta). Ahora, si una página no tiene una propia en "Imagen para compartir", el sitio usa su **hero de móvil recortado a 1200 × 630** (`imagenParaCompartir` en `lib/seo.ts`; orden: propia, hero de móvil, hero de escritorio, la general). Al cambiar la portada en el Studio, la imagen para compartir cambia sola y, como su dirección cambia, WhatsApp y Facebook la descargan de nuevo. Aplica a las 7 secciones con portada; Modelos y Promociones (sin portada) siguen con la general. Comprobado en las 7: JPEG de 1200 × 630 y entre 62 y 126 KB.
- Los heros de **Comonuevos y Contacto** estaban solo como archivos del sitio (`public/images/`, que seguirán de respaldo); se subieron a Sanity el 21 de noviembre para que ellas también funcionen. En Contacto, el texto alternativo de la portada pasó a "Fachada de la agencia Toyota Cuautitlán".
- Aviso para quien genere heros: el recorte quita cerca de un tercio del alto del 4:3, así que conviene dejar aire sobre las cabezas y no poner texto en la imagen. Si un recorte sale mal, se sube una imagen propia.

### Notas

- Compilación completa (49 páginas) sin errores; la página compilada de Aviso a clientes lleva los datos reales, el hero y el recorte de Sanity, y ningún dato de muestra.
- **Pendientes que quedan:** fecha de verificación de los datos de pago; dirección del aviso de privacidad (sigue en `#`); descripciones editables para Inicio, Cotización, Cita de servicio, Acciones de servicio y Catálogo de seminuevos (provisionales); sitemap dinámico (debe omitir las páginas con noindex); el texto alternativo fijo de la imagen de rendimiento de los modelos ("vista trasera ¾").

## 2026-11-21 — Raúl (Claude Sonnet 5.5) (137)

### Cambiado — revisión de textos, SEO editable, pie de página y scroll

- **Párrafos de introducción** (`paginaPreciosServicio`, `paginaFinanciamiento`): ambos llevan ahora frase inicial en negrita (campo nuevo `introDestacado`, como Seguros, Comonuevos, Contacto y Refacciones) y quedaron de 235 y 267 caracteres, en el rango de las demás secciones (216 a 292). Precios de servicio ya no menciona intervalos de servicio (no aplican a todos los modelos). La frase "Elige la sección que necesitas." salió del párrafo y va justo encima de las pastillas (campo `introAcceso`); el botón de cita se alinea con ellas. Textos publicados en Sanity.
- **SEO editable en cada página** (`lib/seo.ts`, `sanity/schemaTypes/camposSeo.ts`): las 6 secciones con documento propio más **Modelos** y **Promociones** (documentos nuevos `paginaModelos` y `paginaPromociones`, `paginasCortasType.ts`) tienen descripción para Google, **imagen para compartir** opcional (`seoImagen`, se recorta a 1200 × 630 JPG) e interruptor **noindex**; los 24 modelos tienen el interruptor noindex. El noindex no surte efecto mientras `app/robots.ts` bloquee todo el sitio. Descripciones nuevas: Modelos "Explora toda la línea Toyota: sedanes, SUVs, minivans, pick-ups, híbridos y deportivos GR. Compara modelos y cotiza en Toyota Cuautitlán."; Promociones "Aprovecha la promoción vigente en Toyota Cuautitlán. Déjanos tus datos y un asesor te contacta con los detalles y tu cotización." Toda página nueva debe nacer con `seoDescripcion`, `seoImagen` y `noIndex`.
- **Textos generales editables en Sanity** (`lib/textos.ts`, con el texto de siempre como respaldo: campo vacío = el sitio no cambia): en "Configuración del sitio", pestaña **Textos legales** (aviso de precios y de rendimiento de los 24 modelos, leyenda de restricciones de Promociones, aviso de privacidad con texto, enlace y dirección) y pestaña **Página de modelo** (franja roja y cierre negro, botón de cotizar, "Elige tu versión", frase de la ficha técnica, "Descubre otras opciones"; `{modelo}` pone el nombre). Son campos generales, no por modelo. Los textos de `/promociones` (título, línea de apoyo, mensaje sin promoción, botones, título y frase del formulario) viven en "Página: Promociones".
- **Pie de página rediseñado** (`components/layout/Footer.tsx`, `PieColumna.tsx`): 4 columnas en escritorio (marca y contacto, Modelos, Compra, Postventa) con el mismo orden y nombres que el menú; en móvil, el contacto primero y las tres listas como acordeón. Contacto con los íconos rojos de la familia (teléfono y WhatsApp; los dos WhatsApp con "Ventas" y "Servicio"). **Redes sociales** (Facebook, Instagram y TikTok, `components/ui/IconosRedes.tsx`), editables en Configuración y declaradas como `sameAs` en los datos para Google. Colores corregidos: títulos blancos, enlaces en gris claro (14:1 de contraste), y el © y el aviso de privacidad en gris medio (antes, etiquetas a 4,3:1). Barra legal con el aviso de privacidad (su enlace sigue en `#`). Las categorías llevan a `/modelos?categoria=...` (no hay página propia por categoría).
- **Catálogo `/modelos`:** el encabezado muestra el nombre de la categoría filtrada y la cuenta real ("7 modelos"). Se quitó "disponibles en Toyota Cuautitlán": hay modelos sobre pedido o que tardan en llegar y la palabra sugería existencias. "Suv's" y "Pickup's" se quedan con apóstrofo (así están en toyota.mx).
- **Texto alternativo:** auditado; ninguna imagen queda sin texto. Se quitó el año "2026" del texto alternativo del hero de los modelos (aparecía también en modelos 2027).

### Corregido — scroll al cambiar de página con el menú fijo

- Al llegar a una página desde otra (pie de página, "Modelos similares"), el menú fijo (64 px en móvil, 80 px desde 1280 px) tapaba el título: `app/globals.css` da a `main > *` un `scroll-margin-top` igual a la altura del menú (**si cambia la altura del menú hay que cambiar esos dos valores**).
- Next.js 16 ya no apaga el scroll suave al cambiar de página, así que la página nueva subía despacio desde donde estaba el visitante: `app/layout.tsx` lleva `data-scroll-behavior="smooth"`. Como eso quita la animación a los enlaces a secciones hechos con `<Link>`, `components/ui/Button.tsx` usa un `<a>` normal cuando el destino es una sección de la misma página (`#versiones`, `#solicitar`) y conserva el scroll suave.

### Notas

- Compilación completa del sitio (48 páginas) sin errores. Probado en escritorio (1440 px) y móvil (375 px).
- Contenido publicado en Sanity al cerrar: párrafos de Precios de servicio y Planes, los campos nuevos de Configuración con los textos de siempre, y los documentos `paginaModelos` y `paginaPromociones`.
- **Pendientes que quedan:** dirección del aviso de privacidad (hoy `#`); `heroAlt` de Contacto en Sanity ("Toyota Cuautitlán, contacto" → "Fachada de la agencia Toyota Cuautitlán"); descripción de Inicio, Cotización, Cita de servicio, Acciones de servicio y Catálogo de seminuevos (provisionales); sitemap dinámico; imágenes para compartir por sección. Detalle en `PROYECTO.md`.

## 2026-11-16 — Raúl (Claude Sonnet 5.5) (136)

### Añadido — página de Promociones (`/promociones`) como aterrizaje de campañas de Meta, con formulario de muestra

- **Página reemplazada** (`app/promociones/page.tsx`): la anterior era una cuadrícula de tarjetas. Ahora sigue la estructura de la página de Xalapa: encabezado compacto (sin hero grande) y, debajo, la **imagen de la promoción a la izquierda y el formulario a la derecha** (en móvil: imagen, botón "Me interesa esta promoción" que baja al formulario, y formulario). Leyenda bajo la imagen: "*Válido al [vigencia de Sanity]" y la de restricciones.
- **Una sola promoción:** la página se usa con anuncios de Meta y la promoción cambia cada mes (en Meta y en la web), así que muestra la activa más reciente cuya vigencia no ha terminado (fecha de hoy en México). Sin promoción vigente: "Por ahora no hay una promoción vigente" y botón a Modelos. Las promociones siguen saliendo de Sanity (documento "Promociones", sin cambios en el esquema).
- **Formulario de 7 campos** (`components/forms/PromocionForm.tsx`): nombre(s), apellido paterno, apellido materno, teléfono de 10 dígitos, correo, forma de contacto y modelo de interés (lista alfabética desde Sanity, preseleccionado si la promoción tiene modelo). Sin versión y sin las preguntas "¿Cómo sería tu compra?" y "¿Cuándo planeas comprar?" (decisión de Raúl, para no restar conversión en tráfico móvil de anuncios). Campo automático `origen` (`promocion-<slug>`). **De muestra: valida con el navegador y todavía no envía datos** (avisa que es de muestra).
- **El formulario es el único medio de contacto de la página** (sin WhatsApp, teléfono ni enlace a Contacto), a propósito, para no perder el seguimiento.
- **Textos aprobados por Raúl:** título "Hablemos de tu próximo Toyota"; frase "Déjanos tus datos y te contactamos con los detalles de la promoción y tu cotización."; botón de envío "Enviar"; aviso de privacidad sin casilla (el enlace queda en `#` hasta que exista la página).
- **Marcadores (el sitio aún no es público):** Sanity no tiene promociones, así que la página muestra una **imagen de muestra** (`public/images/promociones/muestra-promocion.webp`, 1080 × 1080 dibujada). Al cargar la primera promoción real hay que poner `USAR_MUESTRA = false` en `app/promociones/page.tsx` y borrar esa imagen.
- **Planeación (solo documentación):** Promociones queda propuesto como quinto formulario (folio `PRO-`, confirmación `/promociones/gracias`) y se planea la medición de todo el sitio (atribución de campañas, eventos en una capa de datos común, Google Analytics y Tag Manager al final). Detalle en Obsidian `formularios-del-sitio.md` y `plan-de-medicion.md`; pendientes añadidos a `PROYECTO.md` (B.4 y B.5).
- **Revisión:** 1440, 1024 y 375 px, sin desbordes; botón de móvil baja al formulario bajo el menú; estado sin promoción; los tipos no marcan errores en los archivos propios.

## 2026-11-13 — Raúl (Claude Sonnet 5.5) (135)

### Documentado — estado al cerrar la sesión del 12 y 13 de noviembre

- Solo documentación: `PROYECTO.md` H.22 con el estado de cierre, los pendientes inmediatos en orden y cómo retomar; copia en Obsidian (`pendientes-del-proyecto`); memoria de Claude al día (pendientes, regla de que el sitio aún no es público, trampa del esquema de Sanity y nota de sesiones largas). Se borró la rama local `contacto-propuesta` (sin trabajo propio); en el repositorio solo queda `main`.

## 2026-11-13 — Raúl (Claude Sonnet 5.5) (134)

### Añadido — sección Contacto (`/contacto`) tipo directorio, con sus textos y horarios en Sanity

- **Página reemplazada por completo** (`app/contacto/page.tsx`): la de muestra anterior tenía emojis, un horario inventado ("Lun a Sáb 9 a 19") y un mapa con coordenadas falsas. Ahora: hero con la **fachada real de la agencia** (1920 × 680 y 1600 × 1200, en `public/images/contacto/`), introducción, **"Dónde estamos"** (nombre, dirección, teléfono general con ícono, **mapa de Google** con la ficha exacta de la agencia y un botón por aplicación: **Abrir en Google Maps** y **Abrir en Waze**, de contorno) y **"Directorio por departamento"** con una tarjeta por área (Ventas, Servicio, Seguros y Refacciones), cada una con sus horarios y un botón por canal. Detalle y decisiones en `Secciones/Contacto/Contacto.md` y en Obsidian `seccion-contacto.md`; diseño en `SISTEMA-DE-DISENO.md` sección 16.
- **Textos, directorio y horarios en Sanity:** nuevo documento único "Página: Contacto" (`paginaContacto`, schema `sanity/schemaTypes/paginaContactoType.ts`, registrado en `index.ts` y en `structure.ts`; consulta `getPaginaContacto` en `lib/sanity/queries.ts`). Se editan en el Studio: portada, introducción, descripción para Google, mapa incrustado y los dos enlaces, y por cada departamento nombre, extensión (opcional), WhatsApp y horarios (grupos con título opcional y renglones de días y horas). Documento **creado y publicado el 13 nov**.
- **Una sola fuente para los datos de contacto:** la dirección, el teléfono general y los WhatsApp de Ventas y Servicio **no se repiten** en este documento; salen de "Configuración del sitio" (los usa también el menú). Cada departamento elige en el Studio qué WhatsApp usa (el de Ventas, el de Servicio, otro número o ninguno).
- **Botón compartido:** los botones de teléfono y WhatsApp usan `BotonContacto` (CHANGELOG 133): ícono y número dentro, de contorno. El teléfono marca siempre el número general y, si el departamento tiene extensión, espera con dos comas (unos 4 s) y la teclea.
- **Extensiones:** el campo de extensión es **opcional**; mientras esté vacío, el botón llama solo al número general y no muestra "Ext.". Hoy los cuatro departamentos llevan el marcador `000` (idea de Raúl: ceros para ver el lugar de la extensión). Como el sitio todavía no es público (sin dominio propio ni indexación), los marcadores no hacen daño; **antes del lanzamiento hay que ponerlas reales o vaciar el campo**, porque el botón las teclearía en el conmutador de la agencia.
- **Textos aprobados por Raúl:** introducción "Estamos a una llamada o a un mensaje de distancia. En Toyota Cuautitlán estamos listos para ayudarte en lo que necesites. Elige el área con la que quieres hablar y comunícate directo: un asesor te atenderá con gusto." (216 caracteres, enfocada en contactar a distancia y sin enlistar lo que se ve abajo) y descripción para Google "Contacta a Toyota Cuautitlán: dirección, mapa, teléfono y horarios de Ventas, Servicio, Refacciones y Seguros. Llámanos o escríbenos por WhatsApp." (146 caracteres, opción A).
- **Probado y descartado:** un mapa dibujado a la medida (calles de OpenStreetMap, contorno de la agencia y las dos rutas de acceso, alineado con un croquis de referencia); se quitó antes de subir porque Raúl prefirió el de Google. Sus archivos de trabajo se borraron.
- **Notas técnicas:** (1) el esquema que Sanity tiene registrado para el proyecto es antiguo y no incluye Seguros, Comonuevos ni Contacto; por eso la herramienta de documentos del MCP rechaza crear documentos de esos tipos. Se creó y se edita el documento con `npx sanity exec <guion> --with-user-token` (sin tocar el registro compartido). El sitio y el Studio usan el esquema del código y no se ven afectados. Si se quiere que el MCP pueda editar estas páginas, hay que registrar el esquema actualizado una vez con `npx sanity schema deploy`. (2) Los números de Refacciones siguen con marcadores (`55 0000 0000`) hasta que se pongan los reales.
- **Revisión:** escritorio (1440 y 1920 px) y móvil (360 y 390 px), sin desbordes ni errores de consola; el mapa de Google carga con la tarjeta de la agencia; los tipos no marcan errores.

## 2026-11-13 — Raúl (Claude Sonnet 5.5) (133)

### Cambiado — Refacciones: el número con su ícono es el botón (componente compartido `BotonContacto`)

- **Qué cambió** en las tarjetas de contacto de `/postventa/refacciones`: antes llevaban el ícono de 48 px arriba, el título, el número grande en rojo, un texto y un botón rojo (`primary`) con verbo ("Llamar ahora", "Escribir por WhatsApp"). Ahora llevan el título, el texto de apoyo y **un solo botón de contorno (`secondary`) con el ícono de 36 px a la izquierda y el número dentro** (18 a 20 px). Cada tarjeta queda unos 40 px más corta. Los enlaces son los mismos (`tel:` y `wa.me/52…`, este en pestaña nueva).
- **Por qué (decisiones de Raúl, 13 nov):** los dos canales tienen el mismo peso y dos botones rojos apilados no existen en ningún lugar del sitio, así que van de contorno; el número vive en el botón y no se repite aparte; el ícono junto al número se lee como una sola pieza. El ícono es rojo, por eso el botón es de contorno (no se vería sobre rojo).
- **Componente nuevo `components/ui/BotonContacto.tsx`**: tipo (`telefono` o `whatsapp`), número de 10 dígitos, extensión opcional y departamento opcional. Con extensión, el enlace es `tel:<número>,,<extensión>` (cada coma es una pausa de unos 2 s: marca el número general, espera a que el conmutador conteste y teclea la extensión; ajustar a una o tres comas tras probar con el conmutador real). Lo usa también Contacto (CHANGELOG 134).
- **Lectores de pantalla:** el texto visible y el ícono se ocultan y se lee una frase completa ("Llamar ahora al número 55 0000 0000, extensión 123, de Ventas"). El texto del botón que se edita en Sanity ("Llamar ahora", "Escribir por WhatsApp") se conserva solo para esa frase.
- **Excepción a la regla de botones de 14 o 16 px:** el número va a 18 a 20 px (`clamp(18px,1.4vw,20px)`), porque aquí el número es el contenido del botón. Se probaron 16 px (se veía chico), 32 px y 23 px (grandes). La extensión va a 16 px en peso normal para que quepa en pantallas de 360 px.
- **Sin cambios de datos:** Sanity no se tocó. Los números de Refacciones siguen siendo marcadores (`55 0000 0000`) hasta que se pongan los reales en el Studio.
- **Revisión:** escritorio (1440 px) y móvil (360 px), sin desbordes; botones de 59 px de alto; tipos sin errores.

## 2026-11-13 — Raúl (Claude Sonnet 5.5) (132)

### Cambiado — negro oficial `#000` en todos los fondos oscuros y franjas oscuras de ventajas en Seguros y Comonuevos

- **Negro oficial:** `--toyota-dark` pasó de `#1A1A1A` a `#000000` (el negro que marca el manual de marca, decisión de Raúl). Los fondos oscuros ahora usan **todos** `bg-toyota-dark`: el pie de página (todas las páginas), la franja de **Seguridad** de los 24 modelos (antes `bg-foreground`), la franja final de los modelos (antes `bg-black`, ya era `#000`: sin cambio visual) y las dos franjas nuevas. `--foreground` se queda en `#1A1A1A` porque también es el color del texto corrido; los títulos ya iban en `#000` (`text-black`). Se midió en el navegador: pie, franjas y franja de Seguridad dan `rgb(0, 0, 0)`; las franjas grises (`#F5F5F5`) y la roja no cambian.
- **Franjas oscuras de ventajas** (prueba de Raúl, para que el contenido no se vea tan plano): "Por qué asegurar con Toyota Cuautitlán" en **Seguros** y "Por qué elegir un Comonuevo" en **Comonuevos** pasan de gris a negro, con título, `h3` y texto en blanco; los íconos rojos se leen mejor (contraste de unos 3.8:1 a unos 4.6:1). Cada página queda con **una sola** franja oscura en medio. Las franjas grises del cierre de Seguros y de la inspección de Comonuevos no cambian (esta última lleva el logo con texto negro).
- **Probado y descartado:** Planes y Arrendamientos (la franja de beneficios en negro seguida de la franja roja y del pie oscuro pesaba demasiado; se revirtió). **No se aplica en Refacciones**: su franja de ventajas es la última antes del pie y se fundiría con él.
- **Regla** (en `SISTEMA-DE-DISENO.md`, sección 2 y sección 9): máximo una franja oscura por página, nunca la última antes del pie ni pegada a una franja roja que cierre.
- **Pendiente:** decidir más adelante si el texto corrido también pasa a `#000` y si los negros de interfaz que usan `foreground` (relleno de los botones secundarios al pasar el cursor, barras de desplazamiento del selector de colores y del carrusel de versiones) se unifican. Afectaría a las 24 páginas de modelo.

## 2026-11-12 — Raúl (Claude Sonnet 5.5) (131)

### Cambiado — los textos de Comonuevos pasan a Sanity (documento único "Página: Comonuevos")

- **Qué cambió:** `/seminuevos/comonuevos` deja de tener los textos en el código y los lee de Sanity, igual que Seguros y Refacciones: nuevo schema `sanity/schemaTypes/paginaComonuevosType.ts` (registrado en `index.ts` y en `sanity/structure.ts`, entrada "Página: Comonuevos" del Studio), consulta `getPaginaComonuevos` en `lib/sanity/queries.ts` y página reescrita para leer el documento. **Documento `paginaComonuevos` creado y publicado el 12 nov** con los textos aprobados, sin cambios.
- **Qué se edita en el Studio:** portada (título, subtítulo, imágenes opcionales, texto alternativo, párrafo con frase en negrita, descripción para Google), franja "Por qué elegir" (título y 3 ventajas con imagen opcional y su texto alternativo), requisitos (título y 4 con ícono elegible de una lista de 10), franja de inspección (título, texto y los grupos con sus puntos) y cierre (título y las tarjetas con texto de botón y **destino del botón**, opcional: mientras esté vacío, `#`). El **logo de Comonuevos** y la cuadrícula siguen en el código (no se editan).
- **Imágenes:** siguen en `public/images/comonuevos/` como respaldo; las del hero y de cada ventaja se pueden sustituir subiendo una en el Studio (las ventajas usan su imagen del sitio según la posición mientras no haya una subida).
- **Verificación:** se comparó el HTML del sitio en vivo (textos en el código) con el de local (textos desde Sanity): el texto y las etiquetas son idénticos, sin cambio visual. Sin cambios de diseño.
- **Descripción para Google y para compartir (`seoDescripcion`), cargada y publicada el 12 nov** con la opción A que eligió Raúl entre tres propuestas (138 caracteres, sin precio ni año): "Seminuevos certificados Toyota con garantía y más de 160 puntos de inspección. Compra o vende tu auto con Comonuevos en Toyota Cuautitlán.". Se lee en `generateMetadata`; no hizo falta desplegar.
- **Pendiente:** el destino de los botones sigue por definir.

## 2026-11-12 — Raúl (Claude Sonnet 5.5) (130)

### Añadido — sección Comonuevos (`/seminuevos/comonuevos`), antes página provisional

- **Página construida** (`app/seminuevos/comonuevos/page.tsx`, antes `SeccionProvisional`): hero con las imágenes de Raúl (escritorio 1920 × 680 y móvil 1600 × 1200: un Corolla blanco con el logo de Comonuevos en la placa), subtítulo de dos renglones ("Compra o vende con la misma confianza que un Toyota nuevo."), párrafo de introducción, franja gris "Por qué elegir un Comonuevo" con 3 ventajas con imagen (800 × 450, no con ícono), "Qué debe cumplir un auto para ser Comonuevo" con 4 requisitos con ícono, franja gris "Más de 160 puntos de inspección" con 3 tarjetas y cierre "¿Qué quieres hacer?" con dos tarjetas y su botón. Contenido tomado de toyotacuautitlan.com.mx/comonuevos y de toyota.mx, condensado y revisado en localhost con Raúl. Patrones reutilizados: `SectionHero`, franja gris de ventajas, tarjetas con borde y línea roja de Seguros, `Button primary`; sin valores nuevos de diseño.
- **Logo de Comonuevos** (`public/images/comonuevos/comonuevos-logo.svg`) como **sello de la franja de inspección**: en escritorio, centrado sobre la tercera tarjeta (misma cuadrícula de 3 columnas, 24 px de separación); en móvil, centrado arriba del título. Rojo igualado al del sitio (`#EB0A1E`; el original venía en `#EC1E31`). No va en la introducción: junto al título "COMONUEVOS" se leía el nombre dos veces.
- **3 íconos nuevos en `components/ui/HighlightIcon.tsx`** (el diccionario llega a **29**): `distribuidor` (agencia con toldo y puerta), `mantenimiento` (llave de boca en U cruzada con una herramienta, 3 trazos) e `inspeccion` (portapapeles con tres casillas, 4 trazos). Dibujados a partir de las referencias de Raúl con el método de siempre (trazo 1.0, remates redondos, sin relleno, lado mayor de 19, 48 px en la franja de requisitos). El velocímetro de "Hasta 150,000 km y 8 años" es el que ya existía. Referencias y trazos finales en `Secciones/Comonuevos/iconos/`.
- **Textos en el código al subirla** (pasaron a Sanity el mismo día, ver CHANGELOG 131). Referencia de textos en `Secciones/Comonuevos/Comonuevos.md` y en Obsidian `seccion-comonuevos.md`.
- **Garantía:** la tarjeta dice "3 años o 60,000 km a partir de la fecha de compra (o hasta que el odómetro marque 160,000 km)", con la redacción de toyota.mx (el aviso legal completo no está disponible) y la ortografía limpia ("ó" a "o", sin el "hasta" repetido).
- **Pendientes:** los dos botones del cierre apuntan a `#` (destino por definir: formulario, teléfono o WhatsApp); `description` de la página sigue provisional ("Seminuevos Comonuevos en Toyota Cuautitlán."); horarios, cuando la agencia los envíe. El menú ("Seminuevos > Comonuevos") y el pie ya enlazaban a la página, así que desde este cambio muestra la sección real.

## 2026-11-12 — Raúl (Claude Sonnet 5.5) (129)

### Añadido — franja roja final en Planes y Arrendamientos ("¿No sabes qué plan elegir?")

- **Qué es:** una franja roja con botón blanco al final de `/financiamiento/planes-y-arrendamientos`, después de los beneficios y antes del pie, para quien no sabe qué plan elegir (los botones "Cotizar" de cada plan siguen). Texto de respaldo: título "¿No sabes qué plan elegir?", apoyo "Cuéntanos qué buscas y un asesor te ayuda a encontrar la mejor opción.", botón "Quiero asesoría". El botón apunta a `#` (`ENLACE_ASESORIA`) hasta que exista el formulario; entonces llevará a `/financiamiento/solicitud` con el plan "No lo sé, quiero asesoría" ya marcado.
- **Por qué roja:** el 10 nov se había quitado la franja negra del cierre porque se fundía con el pie; la roja ya existe en el sitio (Precios de servicio y CTA intermedia de los modelos), destaca y no se mezcla con el pie ni con la franja gris de beneficios.
- **Componente compartido nuevo `components/ui/FranjaCta.tsx`**, sacado de la función local `FranjaCita` de `app/postventa/precios/page.tsx`, que ahora lo importa (sin cambio visual: se verificaron títulos, botones, color y espaciado de las dos franjas).
- **Studio:** nuevo grupo "Franja final" en "Página: Financiamiento" con `franjaTitulo`, `franjaApoyo` y `franjaBoton` (opcionales; consulta `getPaginaFinanciamiento` actualizada). **Textos cargados y publicados en Sanity el 12 nov** (los mismos del respaldo del código: título, apoyo y botón), a petición de Raúl; ya se editan desde el Studio.

### Documentado — planeación de los 4 formularios (sin código)

- Nota única de Obsidian `formularios-del-sitio.md` (fusionó la anterior `formularios-cotizacion-y-prueba-de-manejo`; las referencias a ese nombre en `PROYECTO.md`, `SISTEMA-DE-DISENO.md` y un comentario de `components/modelo/VersionesCarousel.tsx` se actualizaron al nombre nuevo; las entradas viejas de este CHANGELOG conservan el nombre antiguo porque son historial).
- **Decisiones de Raúl (12 nov):** cuatro formularios separados (Cotización, Prueba de manejo, Financiamiento, Cita de servicio), cada uno en **página propia** (no ventana emergente) y con su **página de confirmación**. Direcciones: `/cotizacion` (se queda), `/prueba-de-manejo`, `/financiamiento/solicitud`, `/postventa/cita-de-servicio` (la actual `/cita-de-servicio` redirigirá a la nueva) y, para cada confirmación, la misma dirección más `/gracias`.
- **Campos:** bloque común (nombre, apellido paterno y materno obligatorios, teléfono de 10 dígitos, correo, forma de contacto); Cotización con modelo y versión obligatorios; Prueba de manejo con modelo y "cuándo" (lo más pronto posible, la próxima semana, en 15 días) y horario (mañana, mediodía, tarde), sin calendario; Financiamiento con plan (planes y arrendamiento en dos bloques, más "No lo sé, quiero asesoría") y modelo y versión opcionales; Cita de servicio sin fecha ni horario, con modelo (más "Otro"), año, tipo de servicio y kilometraje. Listas de modelos alfabéticas. Aviso de privacidad con la frase "Al dar clic en X, aceptas…", sin casilla (el aviso aún no existe).
- **Confirmación:** folio corto con prefijo (`COT-`, `PRU-`, `FIN-`, `SER-`) y caracteres al azar, nombre y apellido paterno, correo y teléfono ocultos en parte, vehículo y versión, y el mensaje "En breve un asesor se pondrá en contacto contigo". Campo oculto `origen` en cada envío para medir desde dónde llegó.
- **Pendiente de definir:** a dónde llegan los envíos (correo o CRM), aviso de privacidad, destino del botón de Seguros. Nada de esto está construido.

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (128)

### Cambiado — limpieza de ramas: solo queda `main`, local y en GitHub

- **Se borraron las 45 ramas locales y las 20 de GitHub**, todas ya fusionadas a `main` (se comprobó con `git branch --merged` y `--no-merged`: ninguna tenía trabajo sin integrar; el contenido y el historial de commits se conservan). Borrado seguro (`git branch -d`, que se niega a borrar una rama con trabajo sin fusionar). No cambia nada de lo publicado y no dispara despliegue.
- **Para Beto:** si tiene en su computadora alguna de esas ramas, solo desaparecieron de GitHub; en su máquina quedan hasta que las borre (`git fetch --prune` limpia las referencias viejas). Para cada tarea nueva: rama desde `main` actualizado y, **al fusionar, borrar la rama (local y remota)** para que no se vuelvan a acumular.
- **Ramas borradas en GitHub (20):** `agents-regla-consultar-sistema-diseno`, `auditoria-documentacion-22-agosto-tarde`, `auditoria-documentacion-desactualizada`, `base-diseno-iconos-tipografia-sitewide`, `corolla-pulido-imagenes-y-scroll-movil`, `corolla-schema-contenido-dinamico`, `flechas-navegacion-versiones-mobile`, `flechas-simetricas-versiones`, `jerarquia-encabezados-h1-h2-h3`, `migrar-corolla-a-sanity`, `modelo-secciones-condicionales-por-datos`, `quitar-campo-galeria-generico`, `quitar-degradado-versiones-mobile`, `reorganizar-documentacion-referencia-vs-estado`, `revision-ux-mobile-360-versiones-ctas`, `robots-txt-bloquear-indexacion-temporal`, `tarjetas-version-alineadas-mobile`, `textos-breves-versiones-exterior-galeria`, `visor-360-mas-grande`, `visor-360-tamano-y-nitidez`.
- **Notas de Obsidian reordenadas** (11 nov): la carpeta del proyecto en la bóveda pasó de 17 notas sueltas a subcarpetas por tema, con `01 índice.md` como punto de entrada y un índice de prompts (`50 ✨ Prompts/00 prompts.md`). Solo afecta a la bóveda de Raúl; el contenido de las notas se conservó (las dos notas de sección, Financiamiento y Postventa, se reordenaron en estado, pendientes, decisiones e historial).

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (127)

### Añadido — sección Seguros (`/financiamiento/seguros`), con sus textos editables en Sanity y 4 íconos nuevos

- **Página construida** (antes provisional, `SeccionProvisional`): hero con las imágenes de Raúl, párrafo de invitación, franja gris "Por qué asegurar con Toyota Cuautitlán" (4 ventajas), "Qué cubre tu seguro" con las 12 coberturas agrupadas en 3 tarjetas (Tu Toyota, Tus ocupantes y terceros, Apoyo cuando lo necesitas) y una nota sobre las condiciones de la póliza, y cierre "Protege tu Toyota con el respaldo que necesitas" con el botón "Cotiza tu seguro". Partió de un Markdown de Raúl (`Secciones/Seguros/Seguros.md`) y de una propuesta de Claude revisada en localhost: textos en afirmativo (sin contraste retórico ni guion largo), cuarta ventaja "Atención de principio a fin", sin el asterisco del original (no tenía condición). Diseño en `SISTEMA-DE-DISENO.md` sección 13.
- **Textos en Sanity:** documento único "Página: Seguros" (`paginaSeguros`, nuevo schema `sanity/schemaTypes/paginaSegurosType.ts`, registrado en `index.ts` y en `sanity/structure.ts`; consulta `getPaginaSeguros` en `lib/sanity/queries.ts`). Publicado el 11 nov con los textos aprobados y las dos imágenes del hero (1920 × 680 y 1600 × 1200). `public/images/seguros/` queda como respaldo. El schema pasa la validación de la CLI (0 errores, 0 advertencias).
- **Botón "Cotiza tu seguro" sin destino** (decisión de Raúl: aún no se define): apunta a `#`, como los demás botones de cotizar. El campo opcional `cierreEnlace` del Studio permite definirlo después sin tocar código.
- **Íconos nuevos** hechos con referencias de Raúl (método: leer los trazos, superponer sobre la referencia, revisar en `/preview-iconos`, "aplica"): `refacciones` (caja con engrane), `tecnicos` (persona con llave), `agencia` (pin) y `atencion` (audífonos). `HighlightIcon.tsx` pasa a 26 íconos (`SISTEMA-DE-DISENO.md` sección 7).
- **Pendientes:** destino del botón; descripción para Google y para compartir ya cargada (opción B de Raúl, 147 caracteres: "Seguros para tu Toyota: cobertura de daños, robo, responsabilidad civil y asistencia vial, con refacciones originales. Cotiza en Toyota Cuautitlán."), falta probar la vista previa en WhatsApp tras el deploy; en pantallas de 1920 px o más se recorta un poco el cabello del papá del hero de escritorio (decisión de Raúl: se queda así). No incluye paquetes ni promociones de meses sin intereses (no estaban en el texto).

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (126)

### Cambiado — medida estándar del hero de las secciones: 1920 × 680 (escritorio) y 1600 × 1200 (móvil), exportados a calidad 80

- **Decisión de Raúl:** todos los heroes de página de sección (Financiamiento, Postventa, y las que siguen) se exportan a **1920 × 680 px** (escritorio) y **1600 × 1200 px** (móvil), WebP, calidad 80, sin canal alfa. Deja sin efecto la prueba de resolución mayor del 10 de noviembre (2880 × 1020 y 2400 × 1800): midiendo lo que recibe cada pantalla, la diferencia de nitidez es casi imperceptible (46 dB en retina) y para el móvil no hay diferencia medible. Es la medida que ya decían `SISTEMA-DE-DISENO.md` sección 9 y el código de `SectionHero`.
- **Calidad de servido sin cambios:** `SectionHero` sigue pidiendo `quality: 85` al optimizador de imágenes; es independiente de la calidad de exportación del archivo (80).
- **Imágenes reemplazadas en Sanity** (Raúl reexportó desde su PSD): "Página: Financiamiento", "Página: Precios de servicio" y "Página: Refacciones". Se subieron 6 imágenes nuevas (3 de 1920 × 680 y 3 de 1600 × 1200) y se cambiaron solo las referencias de imagen; textos y texto alternativo intactos. Verificado en local y en producción (el aviso automático de Sanity regeneró las páginas).
- **Etiquetas del Studio corregidas** en `paginaRefaccionesType.ts` (decían 2880 × 1020 y 2400 × 1800; ahora 1920 × 680 y 1600 × 1200, igual que Financiamiento y Precios de servicio).
- **Hero reemplazado otra vez (11 nov, más tarde):** Raúl cambió los heroes de **Planes y Arrendamientos** (pareja retirando la tela roja de entrega de un Corolla gris) y de **Refacciones** (versión con etiquetas en español) por nuevos de 1920 × 680 y 1600 × 1200; subidos a Sanity solo cambiando las referencias. En Planes y Arrendamientos el título "ARRENDAMIENTOS" roza el frente del auto a 1440 px (aceptable por el degradado; si se quisiera, reducir el auto 8 a 10 % en el PSD).
- **Quinta depuración de imágenes huérfanas (11 nov):** se borraron 13 imágenes sin ninguna referencia (1.3 MB): 3 ángulos viejos del Camry HEV, 6 versiones de prueba del hero de Financiamiento (10 nov) y las 4 que se reemplazaron esa tarde. Antes, ese mismo día, ya se habían borrado por separado las 6 imágenes de 2880 × 1020 y 2400 × 1800 que dejó la estandarización. Con seguro: el script aborta si el número encontrado no coincide y vuelve a comprobar 0 referencias antes de borrar. Resultado: 0 huérfanas de 2,670 imágenes.

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (125)

### Cambiado — respaldo de regeneración de 60 s a 1 hora, y lista de pasos para conectar el dominio propio

- **`revalidate` ahora es 3600 (1 hora) y se declara solo en `app/layout.tsx`.** Con el aviso automático de Sanity (CHANGELOG 124) los cambios llegan en segundos; el respaldo solo cubre el caso de que un aviso fallara. Se subió porque el cliente de Sanity ya no usa la CDN y regenerar cada minuto habría multiplicado las consultas con mucho tráfico. Se quitó el `revalidate = 60` propio de Planes y Arrendamientos, Precios de servicio y Refacciones (quedaban en 60 por separado): ahora heredan el del layout, un solo lugar para cambiarlo.
- **Comprobado en producción tras el cambio:** ida 5 s y vuelta 4 s con el respaldo en una hora (el aviso hace todo el trabajo); las tres páginas que tenían su propio valor también se actualizan; dirección real restaurada.
- **Costo asumido:** si un aviso fallara, el cambio tardaría hasta una hora en verse (mientras tanto, volver a publicar en Sanity o pedir un deploy lo corrige).
- **`PROYECTO.md`, sección "Dominio":** lista ordenada de lo que hay que hacer antes, durante y después de conectar `toyotacuautitlan.com.mx` (coordinar con el servidor actual y no tocar el correo, qué páginas salen públicas, redirecciones 301 si hay tráfico, DNS y SSL en Vercel, cambiar la URL del webhook de Sanity, `robots.ts` y sitemap, imagen para compartir, CORS del Studio, redirigir la URL de Vercel, Search Console). Copia en Obsidian `pendientes-del-proyecto.md`.
- **Archivos:** `app/layout.tsx`, `app/postventa/precios/page.tsx`, `app/postventa/refacciones/page.tsx`, `app/financiamiento/planes-y-arrendamientos/page.tsx`. Commit `f9457a2`.

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (124)

### Añadido — aviso automático de Sanity al sitio (webhook): los cambios se ven en segundos

- **Qué hace:** cuando se publica, cambia o borra contenido en Sanity (no borradores), Sanity avisa al sitio y éste regenera todas sus páginas al momento. Antes dependía del `revalidate = 60` y de la CDN de Sanity (de ~10 s a 5–10 min).
- **Ruta nueva `app/api/revalidate/route.ts`:** acepta solo llamadas POST firmadas por Sanity con un secreto compartido (`parseBody` de `next-sanity/webhook`, que además espera a que Sanity termine de propagar el cambio). Sin firma o con firma falsa responde 401; sin secreto configurado responde 500 (nunca queda abierta). Si la firma es válida ejecuta `revalidatePath('/', 'layout')` (todas las páginas, cada una se regenera en su próxima visita).
- **Secreto:** variable `SANITY_REVALIDATE_SECRET` creada en Vercel (tipo sensible, Production y Preview) y en el `.env.local` local. Es la primera llave secreta del proyecto.
- **Webhook en Sanity:** "Regenerar sitio al publicar" (id `UIsupdIwqZDIwP9R`, proyecto `tuhugumb`, dataset `production`), POST a `https://toyotacuautitlan.vercel.app/api/revalidate`, eventos crear/actualizar/borrar, sin borradores, filtro `!(_type match "sanity.*")`, carga `{_id, _type}`. **Al conectar el dominio propio hay que cambiar la URL del webhook** (en sanity.io/manage → API → Webhooks).
- **`lib/sanity/client.ts`: `useCdn: false`.** Con la CDN, la regeneración todavía podía leer el dato anterior (una prueba tardó 75 s en la vuelta). Se consulta solo al regenerar una página, no en cada visita.
- **Medición real en producción** (cambio de la dirección en Sanity y restauración): con el aviso y la CDN apagada, ida 4 s y vuelta menos de 1 s medible; con el aviso pero con CDN, ida 8 s y vuelta 75 s; sin aviso, ida 11 s y vuelta 290 s. El `revalidate = 60` queda como respaldo por si un aviso fallara.
- **Prueba local:** sin firma 401, firma falsa 401, firma buena 200.
- **Respaldo:** se subió a 1 hora en el CHANGELOG 125 (por el volumen de consultas sin CDN).
- **Archivos:** `app/api/revalidate/route.ts` (nuevo), `lib/sanity/client.ts`. Commits `a44f5ba` y `8288542`.

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (123)

### Añadido — "Configuración del sitio" en Sanity (teléfono, WhatsApp y dirección) y regeneración automática de todo el sitio

- **Alcance acordado con Raúl:** solo los datos de contacto DEFINITIVOS. Contacto, Cotización y Cita de servicio son páginas de muestra (no revisadas) y **no se tocaron**; horario, correo, redes, extensiones y otros números siguen en revisión y se agregarán cuando estén definidos.
- **Esquema `configuracion` reducido a 4 campos** (`sanity/schemaTypes/configuracionType.ts`): `telefono`, `whatsappVentas` y `whatsappServicio` (10 dígitos, validados, sin espacios ni guiones) y `direccion` (dos renglones). Se quitaron los campos que nadie usaba (horario, correo, redes, mapa, banners de Inicio). Ahora es **documento único** sin lista (`sanity/structure.ts`, `_id: configuracion`). **Documento creado y publicado** con: teléfono 55 5870 6655, WhatsApp Ventas 55 3672 8897, WhatsApp Servicio 55 4584 4859 y la dirección "Autopista México – Querétaro Km. 37.5 / Esq. Calzada de Guadalupe Col. Fracc. Industrial Cuamatla, Cuautitlán Izcalli, México. C.P. 54730".
- **Dónde se usa:** el menú (ícono de teléfono del móvil, desplegable de WhatsApp de escritorio y botones "Ventas" y "Servicio" del móvil) lee de Sanity vía `datosContacto()` (`lib/contacto.ts`), que arma el formato "55 1234 5678" y los enlaces `tel:` y `wa.me/52…`. Los datos estructurados de Google (JSON-LD de la agencia, `lib/structured-data.ts`) llevan el teléfono (+52) y la dirección. **Respaldo:** si el documento no existe o un número no tiene 10 dígitos, se usan los mismos valores en `lib/contacto.ts`. Se comprobó con una prueba de ida y vuelta (se cambió el WhatsApp de Servicio en Sanity, el menú lo mostró y se restauró).
- **Regeneración automática de todo el sitio (cierra el pendiente de revalidación):** `export const revalidate = 60` en `app/layout.tsx`. **Medido en producción (11 nov 2026):** un cambio en Sanity apareció en 11 s la ida y tardó 290 s la vuelta (en una prueba anterior, más de 8 min). El `revalidate = 60` es el mínimo entre regeneraciones; el retraso real viene sobre todo de la CDN de Sanity (`useCdn: true` en `lib/sanity/client.ts`), que puede servir el dato anterior unos minutos. Contar con **hasta unos 5 a 10 minutos**, no con "un minuto". Aplica a todas las páginas que cuelgan del layout (los 24 modelos, inicio, provisionales...); las que ya declaraban 60 s siguen igual. Antes, un cambio hecho en Sanity llegaba a las páginas estáticas solo con un deploy nuevo.
- La dirección todavía no se muestra en ninguna página (solo en los datos para Google): decidir con Raúl si va en el pie de página.

## 2026-11-11 — Raúl (Claude Sonnet 5.5) (122)

### Corregido — "Modelos similares" se veía más grande y descuadrado en móvil (los 24 modelos)

- **Síntoma (captura de Raúl):** en móvil y tableta, las tarjetas del carrusel "Modelos similares" se salían de la pantalla y el texto aparecía cortado ("Sedán compacto de 1.5L y 105 HP, con versiones ma…").
- **Causa:** las tarjetas llevaban `max-desktop:min-w-[80vw] max-desktop:flex-shrink-0` dentro de un contenedor `flex overflow-x-auto`. Con solo un ancho mínimo, el ancho real de cada tarjeta lo decidía su texto más largo sin partir (ancho "máximo del contenido"): en el Yaris Hatchback a 375 px medían 465, 514 y 445 px.
- **Arreglo:** una línea en `app/modelos/[slug]/page.tsx`, `max-desktop:min-w-[80vw]` pasa a **`max-desktop:w-[80vw]`** (ancho fijo, `flex-shrink-0` se conserva). Ahora miden 300 px a 375 px, el texto se parte en dos renglones y se asoma la siguiente tarjeta. Escritorio no cambia (el carrusel solo existe en móvil y tableta). Se buscó el mismo patrón en el resto del sitio y no hay más casos.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (121)

### Cambiado — degradado más largo en el hero de Planes y Arrendamientos (sin afectar a las demás páginas)

- La palabra "ARRENDAMIENTOS" (a 72 px llega casi al 55 % del ancho) caía donde el degradado blanco del hero ya era transparente, sobre el brazo y la camisa del asesor, y se perdía. `SectionHero.tsx` recibe una opción nueva **`degradadoAmplio`** (apagada por defecto): con ella el degradado pasa de "blanco hasta 25 %, 50 % en 40 %, transparente en 55 %" a **"blanco hasta 35 %, 50 % en 52 %, transparente en 68 %"**. Solo `app/financiamiento/planes-y-arrendamientos/page.tsx` la enciende; Precios de servicio, Refacciones, las páginas provisionales y los 24 modelos (que tienen su propio hero) quedan idénticos. Solo escritorio: en móvil no hay degradado.
- Costo visible: el auto del fondo se desvanece un poco más, casi imperceptible porque ya estaba muy difuminado.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (120)

### Cambiado — menú más legible (texto, espacio, WhatsApp, Seminuevos y Protección extendida)

- **Tamaño del texto (solo escritorio):** barra superior, desplegables y mega menú **a 15 px** (antes 14 px la barra y 15 px el mega menú; los desplegables sencillos van igual que la barra para que lo que se despliega no sea más grande que su encabezado). Precio en el mega menú 14 px; etiquetas del desplegable de WhatsApp 13 px. **"Cotizar" sube a 16 px** (regla de botones: 14 o 16). El menú móvil se queda en 16 px.
- **Mega menú de Modelos con más espacio:** filas de categoría `py-6` (unos 72 px, como toyota.mx), columna de categorías de 260 a 300 px, tarjetas con separación de 24 px en horizontal y 32 px en vertical, y más aire entre foto, nombre y precio. Los desplegables sencillos llevan `py-3.5` por fila y `min-w-[240px]`.
- **Menú con 7 elementos** (lista `ITEMS_MENU` en `Navbar.tsx`, que sirve a escritorio y móvil): Modelos (mega menú), Promociones, **Financiamiento** (grupo), **Seminuevos** (grupo nuevo: Comonuevos y Catálogo), Postventa (grupo), **Protección extendida** (enlace directo, EXTERNO) y Contacto. Páginas provisionales nuevas: `/seminuevos/comonuevos` y `/seminuevos/catalogo` (componente compartido `components/ui/SeccionProvisional.tsx`, que también usan ya Seguros y Acciones de servicio). El pie de página suma esas dos y Protección extendida.
- **Cambio de menú a `xl:` (1280 px), antes `lg:` (1024 px).** Con 7 elementos la barra completa no cabe por debajo de 1280 px. Entre 1024 y 1279 px se usa ahora la hamburguesa, y la cabecera mide 64 px (80 px desde `xl:`); se movieron juntos la cabecera, el mega menú, `pt` de `main` en `app/layout.tsx` y `scroll-mt` de los accesos de `/postventa/precios`. Separación entre elementos del menú: 24 px (a 1280 px quedan unos 29 px entre el logo y "Modelos" y unos 28 px entre "Contacto" y WhatsApp).
- **WhatsApp en escritorio:** botón con **solo el ícono** (el de la familia, línea roja, 30 px; el texto "WhatsApp" queda para lectores de pantalla) junto a "Cotizar". Despliega **Ventas 55 3672 8897** y **Servicio 55 4584 4859** (números reales de Raúl, con el ícono de 17 px junto a cada etiqueta). En el menú móvil, los botones del fondo dicen **"Ventas" y "Servicio"** (antes "WhatsApp ventas / servicio", que a 375 px se partía en dos líneas) con el ícono de 26 px, y usan las mismas constantes. Se probó el logo verde de WhatsApp y Raúl prefirió el rojo de la familia ("más integrado"); no quedó ningún archivo del logo verde. El teléfono del encabezado móvil sigue siendo 55 5870 6655.
- **Enlace externo:** Protección extendida lleva a `https://toyota.proteccionpremium.com.mx/?sucursal=toyota_cuautitlan` (constante en `lib/enlaces.ts`), se abre en otra pestaña (`target="_blank"`, `rel="noopener noreferrer"`) y lleva la flecha **↗** (`components/ui/IconoExterno.tsx`, con texto oculto "se abre en una pestaña nueva"). En el menú móvil la flecha reemplaza al chevron de esa fila. Regla para cualquier enlace que salga del sitio. Se quitó la página provisional `/proteccion-extendida`.
- **Refacciones:** los dos botones de contacto (Llamar ahora y Escribir por WhatsApp) quedan **iguales, `primary` en rojo** (eran rojo y contorno); son canales de igual peso. Se actualizó la descripción del campo "Formas de contacto" en el esquema. Los íconos de las tarjetas siguen siendo los rojos de línea. Los números de Refacciones **siguen ficticios (`55 0000 0000`)**: Raúl aún no los tiene.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (119)

### Cambiado — "Financiamiento" pasa a ser un grupo del menú, con "Planes y Arrendamientos" y "Seguros"

- **Menú (escritorio y móvil) y pie de página:** "Financiamiento" ya no es un enlace, solo el encabezado de un desplegable (igual que "Postventa") con dos opciones: **Planes y Arrendamientos** y **Seguros**. Orden del menú: Modelos, Promociones, Financiamiento (grupo), Postventa (grupo), Contacto. En el pie, la columna de Vehículos trae las dos opciones en lugar de "Financiamiento".
- **Código del menú unificado:** `Navbar.tsx` define una sola lista `GRUPOS_MENU` (Financiamiento y Postventa) y el desplegable de escritorio es un componente (`GrupoEscritorio`). El acordeón móvil pasó de `ServicioMobileAccordion.tsx` a `GrupoMobileAccordion.tsx` y recibe el `label`. Un tercer grupo se agrega solo con sumarlo a la lista.
- **Planes y Arrendamientos = la página que era Financiamiento**, sin cambios de contenido (mismo documento de Sanity "Página: Financiamiento"). URL nueva `/financiamiento/planes-y-arrendamientos` (carpeta `app/financiamiento/planes-y-arrendamientos/`); título de la pestaña "Planes y Arrendamientos". **`/financiamiento` redirige (307, temporal) a esa URL**, a propósito temporal para poder darle otro uso a `/financiamiento` más adelante (`next.config.ts`).
- **Hero en Sanity (publicado directo):** título "Planes y Arrendamientos" (antes "Financiamiento") y subtítulo "Conoce las alternativas para / estrenar y elige la tuya." (dos renglones; el contenedor del subtítulo mide 340 px y admite unos 31 caracteres por renglón: con tres renglones o con un renglón de más de 31 caracteres se veía mal).
- **Seguros (provisional):** `app/financiamiento/seguros/page.tsx`, hero con las imágenes de reserva y "Estamos preparando esta sección.", mismo patrón que Acciones de servicio. El contenido se define después.
- **Pendientes:** contenido y diseño de Seguros; el documento de Sanity se sigue llamando "Página: Financiamiento" en el Studio (renombrarlo es opcional).

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (118)

### Cambiado — los textos de Refacciones pasan a Sanity (documento "Página: Refacciones")

- **Esquema nuevo** `sanity/schemaTypes/paginaRefaccionesType.ts` (documento único `paginaRefacciones`, registrado en `schemaTypes/index.ts` y en `sanity/structure.ts` junto a Financiamiento y Precios de servicio). Tres grupos: **Portada** (título, subtítulo, imágenes de hero de escritorio y móvil, texto alternativo, primera frase en negrita y texto del párrafo de invitación, descripción para Google de máx. 160 caracteres), **Contacto** (título de la sección y 1 a 2 tarjetas) y **Ventajas** (título de la franja y lista de ventajas con título, texto e ícono).
- **Tarjetas de contacto por tipo:** cada una tiene `tipo` (Teléfono o WhatsApp), título, `numero` (exactamente 10 dígitos, validado), texto de apoyo y texto del botón. La página formatea el número ("55 1234 5678") y arma sola el enlace (`tel:` o `https://wa.me/52…`), el ícono y el estilo del botón (WhatsApp `primary`, Teléfono `secondary`).
- **Ícono de cada ventaja** elegido de una lista (seguridad, engranes, velocímetro, sello, protección, confianza); si falta, se muestra `IconoGenerico`.
- **Consulta** `getPaginaRefacciones()` en `lib/sanity/queries.ts` y página `app/postventa/refacciones/page.tsx` reescrita para leer de ahí (`revalidate = 60`, descripción para Google desde `seoDescripcion`; si el documento no existe, 404). Las imágenes de `public/images/postventa/` quedan como respaldo si no hay una subida.
- **Contenido cargado** con los textos que estaban en el código, y las dos imágenes de hero subidas a Sanity (`image-8b67f01c…` escritorio y `image-48d2e851…` móvil). Se comprobó que un cambio de número en Sanity se refleja en la página (prueba y restauración).
- **Los números siguen siendo ficticios (`5500000000`).** Para poner los reales: Studio, "Página: Refacciones", pestaña Contacto.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (117)

### Añadido — página de Refacciones, íconos nuevos y íconos de 48 px en las franjas de beneficios

- **`/postventa/refacciones` (antes provisional):** hero con imágenes de Raúl (`public/images/postventa/refacciones-hero-desktop.webp` y `-mobile.webp`, 2880×1020 y 2400×1800), texto de invitación a contactar, sección **"Cotiza tus refacciones"** con tarjetas de **Teléfono** y **WhatsApp** (número en rojo, texto de apoyo y botón: "Llamar ahora" `secondary`, "Escribir por WhatsApp" `primary`) y, al final, la franja gris **"Por qué elegir refacciones originales"** con 4 ventajas en 4 columnas (2×2 en tableta, 1 en móvil). Orden decidido con Raúl: el contacto va justo después del texto de invitación y las ventajas cierran como refuerzo. Texto de invitación con "(VIN)". **Los números son ficticios (`55 0000 0000`)** y los textos viven en el código, no en Sanity (pendiente de Raúl: números reales y decidir si pasan a Sanity). El comentario al inicio del archivo lo advierte.
- **Íconos nuevos en `HighlightIcon.tsx`** (de 17 a 22), todos de referencias de Raúl: `engranes` (dos engranes sin tocarse), `velocimetro`, `sello` (medalla con estrella), `telefono` (auricular sólido con dos ondas, contorno extraído de la referencia) y `whatsapp` (globo con trazo 1.25 y auricular relleno, como el logo). `seguridad` se reutiliza en "Calidad y confianza". **Excepción documentada a "sin relleno"** solo para los íconos de contacto.
- **Tamaño de íconos:** `HighlightIcon` e `IconoGenerico` aceptan `size` (36 por defecto, que conserva la barra de destacados de los 24 modelos, verificado con `/modelos/hilux`). Las franjas de beneficios de **Financiamiento** y las ventajas y tarjetas de contacto de **Refacciones** usan **48 px** (`TAMANO_ICONO_BENEFICIOS`, una sola constante).
- **Documentación:** `SISTEMA-DE-DISENO.md` (sección 7 de íconos y nueva sección 12 de Refacciones) y `PROYECTO.md` (H.10). La página local `/preview-iconos` (no se sube) lista los 22 íconos.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (116)

### Cambiado — imágenes hero nuevas de Precios de servicio y de Financiamiento (contenido en Sanity, sin cambios de código)

- **Precios de servicio** (`paginaPreciosServicio`): primer hero real (antes placeholder gris): un técnico de Toyota Cuautitlán revisando el nivel de aceite en el taller. Escritorio 2880×1020 y móvil 2400×1800 (WebP, desde `Secciones/Postventa/precios-de-servicio/Imagenes/servicio-hero-*.webp`). Texto alternativo: "Técnico de Toyota Cuautitlán revisando el nivel de aceite del motor en el taller de servicio" (antes decía solo "Precios de servicio").
- **Financiamiento** (`paginaFinanciamiento`): reemplaza el hero de escritorio y el móvil (`Secciones/Financiamiento/imagenes/financiamiento-hero-*.webp`, mismas medidas). Misma escena (asesor entregando las llaves a una clienta en la sala), por lo que el texto alternativo no cambia.
- Subidas con la CLI de Sanity y publicadas directo; verificado en producción (la página regenera cada 60 s, sin deploy). **2 imágenes huérfanas nuevas** (los hero anteriores de Financiamiento: `f4e9fc08…` escritorio y `2a8491ad…` móvil); con ellas son **9** para la próxima auditoría. La carpeta local `Secciones/Servicio/` ahora se llama `Secciones/Postventa/`.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (115)

### Cambiado — pastillas de acceso rápido y filtros del catálogo con esquinas rectas

Los accesos rápidos de `/postventa/precios` (Kilometrado, Frenos, RAV4 PHEV, GR y Supra) y los filtros de categoría de `/modelos` pasan de `rounded-full` a esquinas rectas (mismo borde gris, texto y hover rojo; el filtro activo sigue en rojo). Motivo: eran la única excepción a la regla de "sin esquinas redondeadas" en botones, y junto al botón rojo de cita desentonaban. Aprobado por Raúl tras verlo en local. `SISTEMA-DE-DISENO.md` (sección 11 y las notas de homologación) actualizado. Los demás `rounded-full` que quedan son círculos (flechas de carrusel, barras y puntos indicadores); la etiqueta de `/promociones` (provisional) se decidirá aparte.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (114)

### Cambiado — las URL de la sección pasan de `/servicio/…` a `/postventa/…`

Para que la dirección coincida con el nombre del menú (Postventa): `app/servicio/` se renombra `app/postventa/`, y las páginas quedan en `/postventa/precios`, `/postventa/refacciones` y `/postventa/acciones-de-servicio`. Se actualizan los enlaces del menú (`Navbar.tsx`) y del pie (`Footer.tsx`). **Redirección permanente (308)** en `next.config.ts`: cualquier `/servicio/…` lleva a su `/postventa/…`, para no dejar rotos enlaces guardados o compartidos. La carpeta de componentes también pasa de `components/servicio/` a `components/postventa/` (4 importaciones en `app/postventa/precios/page.tsx`), para que todo lo que organiza la sección lleve el mismo nombre. El documento de Sanity `paginaPreciosServicio` y los componentes con nombre propio (`TablaKilometrado`, `TarjetasFrenos`, `NotasServicio`) conservan el nombre porque describen la página "Precios de servicio", no la sección; renombrar el tipo obligaría a migrar el documento. Las menciones de la ruta en `PROYECTO.md` y `SISTEMA-DE-DISENO.md` se actualizaron; las entradas anteriores de este archivo conservan la ruta vieja porque describen lo que se hizo entonces.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (113)

### Añadido — botón "Agenda tu cita de servicio" junto a los accesos rápidos de Precios de servicio

En `/servicio/precios`, el botón `primary` (16 px) se suma a la fila de las pastillas de acceso rápido (Kilometrado, Frenos, RAV4 PHEV, GR y Supra): a la derecha en escritorio y, en móvil, en su propia línea a todo el ancho debajo de las pastillas. Usa el mismo texto de las franjas rojas (campo `franjaBoton` de Sanity, respaldo `BOTON_CITA`) y el mismo destino, `ENLACE_CITA = '#'` (pendiente: formulario de cita o WhatsApp de servicio). Ya son tres botones de cita en la página: arriba, franja del medio y franja final.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (112)

### Cambiado — título más corto en el cierre de Financiamiento (contenido en Sanity, sin cambios de código)

El título de la franja de beneficios de `/financiamiento` (campo `beneficiosTitulo` del documento "Página: Financiamiento") pasa de "¿Por qué te conviene financiar la compra de tu Toyota con nosotros?" a **"¿Por qué financiar la compra de tu Toyota con nosotros?"**. Ya publicado en Sanity y verificado en producción (la página regenera cada 60 s, sin deploy). No había copia del texto en el código ni en los documentos.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (111)

### Cambiado — menú "Postventa" con "Acciones de servicio" y un solo subtítulo "EXCEPCIONES:" en las notas del kilometrado

- **Menú:** el grupo "Servicio" pasa a llamarse **Postventa** (escritorio y acordeón móvil; `Navbar.tsx`, `ServicioMobileAccordion.tsx`). Su desplegable queda con Precios de servicio, Refacciones y **Acciones de servicio** (`/servicio/acciones-de-servicio`, página provisional con el mismo patrón que Refacciones: hero con imagen placeholder y "Estamos preparando esta sección."). El pie de página suma el enlace en la columna "Servicios". Las rutas siguen bajo `/servicio/`.
- **Notas del kilometrado general:** las 7 excepciones repetían la palabra "EXCEPCIONES:". Ahora hay una sola línea "EXCEPCIONES:" (nota nueva en Sanity, bloque "Servicio kilometrado") y las 7 notas van sin el prefijo. `NotasServicio.tsx`: una nota de hasta 24 caracteres que termina en ":" se muestra como subtítulo (semibold, sin viñeta, alineado con las viñetas). Los otros bloques no tenían ese problema.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (110)

### Documentación — estado del proyecto y trampas conocidas antes de compactar (sin cambios de código)

`PROYECTO.md` (bloque H) actualiza el siguiente trabajo sugerido (Refacciones, luego Contacto y `configuracion`, Promociones e Inicio), el estado del entorno (`main` en `95720d9`, sin ramas pendientes), la descripción para compartir de las secciones (Financiamiento y Precios de servicio ya la tienen) y suma el punto H.9 con los pendientes abiertos y las trampas conocidas: no correr `prettier --write` (el repo no tiene configuración y reescribe archivos enteros), los conteos engañosos de GROQ con `count(a[].b[filtro])`, el bloqueo falso de comandos bash largos, las capturas atrasadas del navegador integrado tras `scroll_to`, esperar despliegues con Monitor y borrar los scripts temporales de Sanity. La nota `pendientes-del-proyecto` de Obsidian y la memoria de Claude se sincronizaron.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (109)

### Añadido — franjas rojas de cita en Precios de servicio y ajuste de las tarjetas de frenos sin nombre

- **Dos franjas rojas con el botón "Agenda tu cita de servicio"** en `/servicio/precios`: una **en medio** (después de los dos primeros bloques, kilometrado y frenos generales, antes de RAV4 PHEV y GR y Supra) y otra **al final**, antes del pie de página. Son una copia de la CTA intermedia de las páginas de modelo (fondo `bg-toyota-red`, título y apoyo a la izquierda, botón `invert-red` a la derecha; en móvil centradas y apiladas). Reemplazan a dos botones sueltos que se probaron y se descartaron porque se veían aislados. Se descartó la franja negra del final (se funde con el pie oscuro, mismo motivo por el que se quitó en Financiamiento). **El botón todavía no lleva a ningún lado**: `ENLACE_CITA = '#'` en `app/servicio/precios/page.tsx` (cambiar cuando se defina el destino: formulario real de cita o WhatsApp de servicio; `/cita-de-servicio` es hoy un formulario de muestra).
- **Textos editables en Sanity** (grupo nuevo "Franjas de cita" del documento "Página: Precios de servicio"): título y apoyo de cada franja y texto del botón. Valores cargados: medio, "¿Listo para agendar tu servicio?" / "Programa el mantenimiento de tu Toyota."; final, "Mantén tu Toyota al día" / "Agenda tu cita de servicio y cuida tu Toyota."; botón, "Agenda tu cita de servicio". Si un campo queda vacío se usa el texto de respaldo del código. Los apoyos no prometen confirmaciones ni procesos que no están definidos. Se comprobó que un cambio en Sanity se refleja en la página (prueba y restauración).
- **Tarjetas de frenos sin nombre de modelo** (RAV4 PHEV, Supra, GR Corolla y GR Yaris): se quita el relleno superior que dejaba unos 37 px vacíos sobre "4 ruedas"; ahora quedan 9 px arriba y 17 px abajo. Regla por datos (`modelos` vacío); las 15 tarjetas del listado general no cambian.
- Pendientes de la sección sin cambio: vigencias (frenos "1° de enero", el resto "1 de julio"), hero (Raúl trabaja la imagen), destino del botón de cita, Refacciones y `/cita-de-servicio`.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (108)

### Añadido — sección Servicio: menú, página "Precios de servicio" con precios reales y página provisional de Refacciones

- **Menú:** "Servicio" pasa a ser un **grupo sin página propia** con dos opciones, "Precios de servicio" (`/servicio/precios`) y "Refacciones" (`/servicio/refacciones`). Escritorio: desplegable sencillo con hover y clic (`Navbar.tsx`); móvil: acordeón dentro del panel de pantalla completa (`components/layout/ServicioMobileAccordion.tsx`). `/cita-de-servicio` (formulario de muestra) sale del menú pero sigue existiendo y en el pie de página, que suma los dos enlaces nuevos. Orden: Modelos, Promociones, Financiamiento, Servicio, Contacto.
- **Sanity, todo editable** (`sanity/schemaTypes/paginaPreciosServicioType.ts`, documento único "Página: Precios de servicio", regeneración cada 60 s, sin deploy): portada (título, subtítulo, párrafo, hero escritorio y móvil, descripción para Google) y una **lista ordenable de bloques**. Cada bloque: título, nombre corto para el acceso rápido, texto breve, línea opcional de vigencia, tablas, **notas del bloque** (una sola vez al final) y, opcionalmente, **modelos en filas**. Dos tipos de tabla: **kilometrado** (filas intervalo, detalle y precio, con un texto opcional en lugar del precio) y **frenos** (tarjetas con modelo opcional, detalle, "Ocupar dos columnas", 4 ruedas, delanteras y traseras). Cada tabla tiene un solo campo **"Notas y excepciones"**. Precios como número, formateados `$2,195`.
- **Página** (`app/servicio/precios/page.tsx`, `components/servicio/`): hero y párrafo inicial como Financiamiento (línea roja corta solo en móvil); accesos rápidos con pastillas (estilo de los filtros del catálogo); una sección por bloque separada por la línea gris; encabezado `h2` sin etiqueta roja.
  - **Tabla de kilometrado:** estilo de la tabla de rendimiento de los modelos (fondo gris, `<table>` real), kilometraje en peso normal (400), precio en rojo; el encabezado ("Kilometraje (en miles) | Precio (M.N.)") queda solo para lectores de pantalla.
  - **Frenos:** tarjetas por modelo o grupo, 4 por fila en escritorio de 1280 px o más, 3 entre 880 y 1279 px y 2 en móvil; el grupo largo de modelos ocupa dos columnas.
  - **Precio estándar** de toda la sección: **18 px en escritorio y 16 px en móvil**, igual en kilometrado y en frenos.
  - **Filas de modelo** (RAV4 PHEV, y Supra, GR Corolla y GR Yaris dentro del bloque "GR y Supra"): kilometrado a la izquierda, frenos a la derecha y las notas debajo; en móvil, todo en una columna. Cualquier bloque con tabla de kilometrado y de frenos se acomoda así por datos. "Servicio cada X meses o Y km" va en el texto breve del bloque.
  - **Notas:** un único desplegable "Ver notas y excepciones" por sección, cerrado por defecto y a todo el ancho (vigencia e I.V.A. incluidos ahí); no hay lista de notas visible ni línea de vigencia en la parte principal. Las notas compartidas de GR y Supra van una sola vez al final del bloque.
- **Datos reales cargados** desde las imágenes originales de Toyota (`Secciones/Servicio/precios-de-servicio/originales/`), comprobados contra el original en una página local temporal (ya eliminada): kilometrado general (7 filas, $2,195 a $8,950) con listas de modelos por cilindros y todas sus notas y excepciones; 15 tarjetas de frenos; RAV4 PHEV; Supra, GR Corolla y GR Yaris. Se quitó el asterisco del RAV4 PHEV (sin nota en el original). "FJ - CRUISER" quedó como "FJ CRUISER" y los subtítulos de las tarjetas en minúsculas con acentos; el resto del texto, tal como viene impreso.
- **Refacciones:** página provisional con hero y "Estamos preparando esta sección".
- **Probado y descartado por Raúl** (todo revertido): limitar el ancho de la tabla de kilometrado y ponerla junto a los frenos, y convertir los frenos en tabla con encabezado de dos niveles.
- Medido con datos reales: escritorio 4,789 px de alto y móvil 6,848 px, sin desbordes y sin tablas recortadas a 375 px.
- **Pendientes:** (a) **vigencias**: el kilometrado, el RAV4 PHEV y GR y Supra dicen "1 de julio al 31 de diciembre del 2026" y los frenos "1° de enero al 31 de diciembre del 2026"; Raúl las revisa (se corrigen en la última nota de cada desplegable); (b) **imagen del hero** (placeholder gris; Raúl la trabaja, 1920 × 680 escritorio y 1600 × 1200 móvil, se sube en Sanity); (c) **botón "Agenda tu cita de servicio"**: ubicación por definir; (d) contenido de **Refacciones**; (e) qué hacer con `/cita-de-servicio`; (f) todos los precios y notas vencen el 31 de diciembre de 2026.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (107)

### Cambiado — separadores en Financiamiento, espacio del párrafo en móvil de los 24 modelos y Blanco Perlado nuevo del Camry HEV

- **Financiamiento** (`app/financiamiento/page.tsx`): el párrafo introductorio flotaba en un fondo blanco continuo. Se agrega la **línea fina gris** `#E8E8E8` de borde a borde (la misma que usan las páginas de modelo entre secciones blancas) arriba de "Planes de financiamiento" y arriba de "Arrendamientos", con espacios de 40/48 px en escritorio y 40/40 px en móvil. En **móvil** se suma una **línea roja corta** (28×2 px, la de las tarjetas) **centrada** entre el subtítulo del hero y el párrafo; en escritorio no se muestra (a pedido de Raúl, "no aporta"). El espacio del subtítulo a la línea es de 44 px porque es el relleno inferior que ya trae el hero compartido, que no se tocó.
- **Los 24 modelos, solo móvil** (`app/modelos/[slug]/page.tsx`): el espacio entre el botón "Ver versiones y precios" y el primer párrafo bajó de 84 px a **44 px** quitando el relleno superior del párrafo introductorio (`max-desktop:pt-0`); a Raúl le parecía un hueco extraño. Medido en los 24 modelos con marcos de 375 y 1280 px: los 24 dan 44 px en móvil y en escritorio siguen en 40 px, sin cambios.
- **Camry HEV, Blanco Perlado** (contenido ya publicado en Sanity): Raúl cambió los 16 ángulos del 360° del Blanco Perlado porque el anterior se parecía al Blanco. Se subieron los 16 archivos nuevos (`Imagenes por Modelo/camry-hev/360/blanco-perlado/`) y se reemplazaron en el color "Blanco Perlado" (`color18`); los demás colores no se tocaron. Se verificó con un muestreo de color de la carrocería que el Blanco sale azulado (`#DFDFE2`) y el Perlado cálido (`#E1E1DB`); el color de la muestra se quedó en `#F0EDE8`. Quedaron 3 imágenes viejas sin referencia (pendientes de la próxima auditoría de huérfanas). Se dispara el deploy para que se vea en vivo, porque las páginas de modelo son estáticas.
- Documentado en `SISTEMA-DE-DISENO.md` sección 9.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (106)

### Contenido en Sanity y documentación — descripción de Financiamiento y pendiente de las demás secciones (sin cambios de código)

Raúl compartió la tarjeta de WhatsApp de `/financiamiento` y notó que el texto no era adecuado ("Toyota en Toyota Cuautitlán" repetido y una lista de nombres de planes). Eligió la opción 2 y se publicó directo en el documento `paginaFinanciamiento` (campo `seoDescripcion`): "Conoce los planes de financiamiento y arrendamiento Toyota y elige el que mejor se adapte a ti. Cotiza en Toyota Cuautitlán." (124 caracteres). La página regenera cada 60 s, sin deploy. Se anota en `PROYECTO.md` (bloque H.7) y en Obsidian que las demás secciones (Servicio, Contacto, Promociones, Cotización, Catálogo, Inicio) deben llenar su campo de descripción cuando sean definitivas; hoy llevan un texto genérico escrito en el código.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (105)

### Añadido y cambiado — menú móvil a pantalla completa, logo oficial, favicon, imagen para compartir y cabecera de 80 px (rama `menu-pantalla-completa`)

Retoma el tema del menú de toyota.mx (CHANGELOG 104) con las decisiones de Raúl.

- **Menú móvil a pantalla completa** (`components/layout/Navbar.tsx`): hamburguesa a la izquierda (✕ al abrir), logo centrado y ícono de teléfono a la derecha (mismo ancho que la hamburguesa para centrar el logo). El panel ocupa la pantalla bajo la cabecera (`fixed inset-x-0 top-16 bottom-0`), con scroll propio en la lista, `body` bloqueado mientras está abierto y cierre con ✕, Escape o al tocar un enlace. Contiene el acordeón de Modelos y filas con flecha (Promociones, Financiamiento, Servicio, Contacto). Zona fija al fondo: botón rojo "Cotizar" y, en dos columnas, "WhatsApp ventas" y "WhatsApp servicio" (variante `secondary`, 16 px). Se quitó "Llamar" porque el teléfono ya está arriba. Medido a 375×812: con Modelos y una categoría abiertas el contenido mide 783 px y el panel hace scroll en 599 px; ya no quedan secciones inalcanzables.
- **Números pendientes:** ambos botones de WhatsApp apuntan por ahora al WhatsApp de `/contacto` (constantes `WHATSAPP_VENTAS_HREF` y `WHATSAPP_SERVICIO_HREF`); Raúl definirá los números y que todos los botones sean funcionales más adelante.
- **Breakpoint del menú: `md:` → `lg:` (1024 px).** El logo oficial es más ancho que el genérico y a 768 px se pegaba con "Modelos" y "Cotizar". Las tabletas verticales usan el menú nuevo; la barra de escritorio aparece desde 1024 px (113 px libres a cada lado con el logo de 32 px).
- **Logo oficial** (SVG entregado por Raúl en la carpeta `Logotipo/`): `public/images/logo/toyota-cuautitlan-logo.svg` en la cabecera (32 px de alto en móvil, 40 px desde `lg:`) y `toyota-cuautitlan-logo-blanco.svg` en el pie de página (40 px, sobre fondo oscuro). Reemplazan el "TOYOTA" genérico en texto. Observación: el cuadro rojo del SVG blanco es `#ec1b2e` y el del normal `#eb0a1e`; diferencia casi imperceptible.
- **Favicon** a partir de `Logotipo/favicon.png` (512×512): `app/favicon.ico` (16 a 64 px), `app/icon.png` (512) y `app/apple-icon.png` (180).
- **Cabecera de escritorio de 80 px** (antes 64) por petición de Raúl ("un poco más de margen arriba"): `h-16 lg:h-20` en la cabecera y en el contenedor del mega-menú, `top-16 lg:top-20` del mega-menú y `pt-16 lg:pt-20` de `main` (`app/layout.tsx`). Móvil y tableta se quedan en 64 px. La barra oscura superior se descartó y no se anota.
- **Imagen para compartir** (`public/images/toyota-cuautitlan-compartir.jpg`, 1200×630, 181 KB; fuente en la carpeta `Open Graph/`): `app/layout.tsx` la declara en `openGraph.images` y suma `twitter.card = summary_large_image`. La heredan las páginas que no son de modelo; las de modelo siguen con la foto de tarjeta del propio modelo. **La URL absoluta usa `VERCEL_PROJECT_PRODUCTION_URL` o `https://toyotacuautitlan.vercel.app`, no `SITE_URL`:** `toyotacuautitlan.com.mx` todavía lo atiende otro servidor (responde 301 desde nginx), así que la imagen no existe allí. Al conectar el dominio, la variable cambia sola.
- Documentado en `SISTEMA-DE-DISENO.md` sección 10 y en `PROYECTO.md` (bloque H.3).

**Tarjetas independientes y viñetas a 16 px (10 nov 2026, más tarde):** (1) Al abrir "Ver detalles" en una tarjeta, el botón de la tarjeta vecina bajaba al fondo porque la cuadrícula estiraba las dos al mismo alto. Nuevo `components/financiamiento/PlanGrid.tsx` (cliente): cerradas siguen igualadas; al abrir la primera mide y fija las alturas cerradas del cuerpo de cada tarjeta y pasa a `items-start`; el panel de detalles se movió fuera del cuerpo (`PlanCard.tsx`) para que tampoco se mueva el botón de la tarjeta que se abre. Medido en 1440 px (ambas cuadrículas): los botones de una fila no cambian de lugar al abrir una o las dos, la abierta crece (391 a 658 px) y la vecina queda en 391 px; al cerrar todas se libera. (2) Las viñetas de "Ver detalles" bajan a `text-base` (16 px fijo, antes 17.28 px a 1440 px), un escalón debajo de la descripción; en móvil no cambia.

**Descripción de las tarjetas de plan (10 nov 2026, más tarde):** a pedido de Raúl pasó de `text-sm` gris `#555` (copiado de las tarjetas de "Modelos similares") al mismo estilo del párrafo posterior al hero: `clamp(16px,1.2vw,18px)`, color `#1a1a1a` e interlineado 1.7. Medido en 1440 px: 17.28 px, `rgb(26,26,26)` y 29.4 px de interlineado, idéntico al párrafo del hero; las tarjetas crecen a 391 px (planes) y 421 px (arrendamientos). **Después, a pedido de Raúl, también las viñetas de "Ver detalles" y los textos de la franja de beneficios** subieron de 14 px al mismo `clamp(16px,1.2vw,18px)` del párrafo del hero (las viñetas con interlineado 1.6 y los beneficios con 1.7); su color sigue en gris `#555`. Medido: 17.28 px a 1440 px y 16 px a 375 px, 0 desbordes en móvil.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (104)

### Documentación — análisis del menú de toyota.mx y estado del proyecto antes de compactar (sin cambios de código)

A pedido de Raúl se documentó todo lo pendiente antes de compactar la conversación. `PROYECTO.md` suma el bloque **H** al "Resumen de lo que falta" (Financiamiento en producción y sus pendientes, flujo acordado para las próximas secciones, menú, reglas de diseño nuevas, colores del 360° contra fichas y estado del entorno) y corrige E.3 (hoy hay 4 imágenes huérfanas, los hero anteriores de Financiamiento). **Menú (sin aplicar):** se revisó el menú de toyota.mx en móvil y escritorio y el nuestro en un celular de 375 px; hallazgo: nuestro menú móvil, con Modelos y una categoría abiertas, mide 924 px en un celular de 812 px y no tiene scroll propio (Servicio, Contacto y Cotizar quedan inalcanzables). Se le propuso a Raúl hamburguesa a la izquierda con logo centrado y un panel a pantalla completa con scroll propio; queda pendiente su respuesta sobre el lado derecho de la cabecera móvil y los accesos de Llamar y WhatsApp. Se continuará inmediatamente después de compactar. Notas nuevas en Obsidian (`menu-pantalla-completa-propuesta.md`), `pendientes-del-proyecto.md` re-sincronizado y memoria de Claude actualizada.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (103)

### Cambiado — hover de los botones estandarizado (rama `financiamiento-cotizar`, solo localhost, sin subir a main)

Raúl notó que unos botones solo se oscurecían al pasar el cursor y otros cambiaban de forma radical (por ejemplo "Solicitar Cotización" de la franja roja de los modelos, que pasaba de blanco a negro). Regla aplicada en `components/ui/Button.tsx`: los botones **rellenos** (`primary`, `invert-red`, `invert-black`) cambian de tono de forma suave; los de **contorno** (`secondary`, `outline-hero`) se rellenan de negro con texto blanco; ninguno cambia a otro color de marca. Cambios reales: `invert-red` pasa de hover negro a gris claro `#EBEBEB` (igual que `invert-black`) y `outline-hero` pasa de hover rojo a negro (igual que `secondary`) y su contorno de 2 px a 1.5 px (igual que `secondary`). `primary`, `secondary` e `invert-black` no cambian. Es un componente compartido: el efecto llega a las 24 páginas de modelo y a Financiamiento en el siguiente deploy. Verificado en localhost en el Corolla con el cursor encima: "Ver versiones y precios" fondo `rgb(26,26,26)` con texto blanco y contorno de 1.5 px, y "Solicitar Cotización" de la franja roja fondo `rgb(235,235,235)` con texto rojo. Resuelve la parte del hover del pendiente de `SISTEMA-DE-DISENO.md` sobre las dos franjas de cierre (el padding de esos dos botones sigue distinto, sin decidir). `SISTEMA-DE-DISENO.md` sección 5 con la tabla y la regla actualizadas.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (102)

### Cambiado — se quita el cierre negro de Financiamiento y cada plan lleva su botón "Cotizar" (rama `financiamiento-cotizar`, solo en localhost, sin subir a main)

Raúl notó que la franja negra del cierre se fundía con el pie de página y, en vez de pintarla de rojo, decidió **eliminarla junto con su botón "Contáctanos"**: ahora cada tarjeta de plan o arrendamiento lleva un botón **"Cotizar"** al final de las viñetas de "Ver detalles" (`components/financiamiento/PlanCard.tsx`), `Button` variante `primary` (rojo de marca), ancho completo, texto "Cotizar ahora" en `text-base` (16 px, el tamaño más grande que usan los botones de los modelos: los de tarjeta y hero van en 14 px y los cierres de franja en 16 px). Se probó en 18 px a pedido de Raúl, pero introducía una variación frente a los botones de los modelos y lo regresó a 16 px. Lleva `href="#"` (constante `ENLACE_COTIZAR`) porque el formulario todavía no existe, igual que los botones "Cotízalo" de las versiones de los modelos; se cambia en un solo lugar cuando exista. La página termina ahora en la franja gris de beneficios y luego el pie de página. Se quitaron `ctaTitulo`, `ctaTexto`, `ctaBoton` y `ctaEnlace` del esquema de Sanity (`paginaFinanciamientoType.ts`, el grupo pasa a llamarse "Beneficios") y de la consulta. Verificado en localhost (1440 px): sin `#final-cta`, 6 botones "Cotizar ahora" (rojo `rgb(235,10,30)`, 16 px, 554 × 52 px, debajo de la última viñeta), y el botón "Ver detalles" de las tarjetas no se mueve al abrir una. **Subido a `main` (commit `405e4a3`) y en producción el mismo día.** Después del deploy se borraron del documento publicado de Sanity los 4 campos `cta*` (en ese orden, para que la página en vivo no mostrara un cierre vacío): `ctaTitulo`, `ctaTexto`, `ctaBoton` y `ctaEnlace`. Verificado en producción: 6 botones "Cotizar ahora", sin franja de cierre y el resto de la página intacto.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (101)

### Agregado — 6 íconos de la franja de beneficios de Financiamiento (en rama `financiamiento`, sin subir a main)

Raúl entregó una referencia con los 6 íconos (rapidez, tranquilidad, protección, comodidad, confianza y flexibilidad) y se dibujaron con el método de siempre: leer los trazos de la imagen como estructura (coordenadas y curvas, no a ojo), llevarlos a la cuadrícula de 24 con el estilo del sitio (trazo 1.0, remates redondos, sin relleno, rojo de marca, lado mayor de 19) y revisarlos al lado de la referencia en `/preview-iconos` antes de aplicar. Aplicados (a pedido de Raúl, "aplícalos") en `components/ui/HighlightIcon.tsx`: `rapidez`, `tranquilidad`, `proteccion`, `comodidad`, `confianza` y `flexibilidad` (el set pasa de 11 a 17). **No se agregaron a la lista de íconos de los modelos** (`caracteristicas.icono`, sigue en 11). Nuevo campo `icono` (selector con los 6) en cada beneficio de "Página: Financiamiento" (`paginaFinanciamientoType.ts`), consulta actualizada y los 6 beneficios del documento ya publicados con su ícono; sin ícono se muestra `IconoGenerico` de respaldo. Verificado en localhost: los 6 íconos salen de `HighlightIcon` a 36 px con trazo 1, sin genéricos. `/preview-iconos` (local, no va a git) ahora lista los 17 y se quitó la comparación con la referencia; se borró la copia temporal `public/_borrador-ref/`. Referencia y propuesta guardadas en `Secciones/Financiamiento/iconos/`. `SISTEMA-DE-DISENO.md` sección 7 actualizada.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (100)

### Agregado — página /financiamiento (primera página de sección, en rama `financiamiento`, sin subir a main)

Construida a partir del diseño de Raúl en Claude Design, **adaptado al sistema de diseño del sitio** (nada de valores nuevos de `h1`/`h2` ni tamaños de texto): hero heredado del modelo (`components/ui/SectionHero.tsx`), intro, dos secciones de tarjetas (4 planes de financiamiento y 2 arrendamientos) con "Ver detalles" en viñetas (`components/financiamiento/PlanCard.tsx`, componente nuevo con tokens existentes), franja gris de 6 beneficios con **ícono genérico temporal** (`components/ui/IconoGenerico.tsx`), y cierre negro con el patrón del CTA final de los modelos ("¿Listo para estrenar tu Toyota?", frase y botón "Contáctanos" a `/contacto`). Sin etiquetas rojas sobre los títulos (decisión de Raúl). `font-black` se amplía al `h1` del hero de las páginas de sección. Móvil con las reglas del sitio (una columna, hero apilado), sin desbordes.
**Textos editables en Sanity:** nuevo documento único `paginaFinanciamiento` ("Página: Financiamiento" en el Studio, `sanity/schemaTypes/paginaFinanciamientoType.ts`, `sanity/structure.ts`), creado y publicado con los textos de `Secciones/Financiamiento/Financiamiento.md` (corregido "vehiculo" y los puntos finales de viñetas; se quitó el "(ver Cómo funciona abajo)" que sobraba en Flexibilidad; no se respetaron las negritas sueltas del .md porque parecían marcas de edición). Consulta `getPaginaFinanciamiento()` en `lib/sanity/queries.ts`; la página usa `revalidate = 60` para que un cambio del Studio se vea en un minuto sin deploy. **Imágenes:** campos opcionales en Sanity; mientras no se suban se ven placeholders grises de `public/images/financiamiento/` (hero 1920×680 y 1600×1200, tarjetas 1400×400, nombres `financiamiento-*.webp`). Navbar y Footer con el enlace "Financiamiento".
Verificado en localhost (escritorio y móvil 375 px): 1 `h1`, 4 `h2`, 6 tarjetas con despliegue, pesos solo 400/600/900, 0 imágenes rotas, 0 errores de consola, esquema de Sanity validado. `SISTEMA-DE-DISENO.md` sección 9 documenta el patrón para las próximas secciones.

**Prueba de calidad 85 solo en el hero del Yaris Hatchback (10 nov 2026):** a pedido de Raúl, para comparar sin tocar los otros 23 modelos. `HeroPicture` en `app/modelos/[slug]/page.tsx` acepta una prop opcional `quality` y la página la pasa en 85 solo cuando el slug es `yaris-hatchback` (comentario `PRUEBA` en el código). Verificado: Yaris Hatchback pide `q=85` y Yaris Sedán y Corolla siguen en `q=75`. Con el mismo ancho (3840 en pantalla retina) el hero del Yaris Hatchback pesa 97 KB a 75 y 133 KB a 85 (+37 %). **Resultado: Raúl lo encontró imperceptible y no lo aprobó; se revirtió el mismo día.** `app/modelos/[slug]/page.tsx` quedó idéntico a `main` y todos los modelos siguen en calidad 75. El hero de Financiamiento conserva el 85 porque lleva personas y un logo pequeño.

**Calidad de compresión del hero de sección a 85 (10 nov 2026):** a pedido de Raúl, para probar si las personas del hero se ven menos suaves. `next.config.ts` ahora declara `images.qualities: [75, 85]` (75 sigue siendo el valor de todo el sitio, los modelos no cambian) y `SectionHero.tsx` pide `quality: 85`. Medido: la recompresión a 75 perdía poco (39.5 dB contra el archivo de Raúl), así que la mejora esperada es pequeña; el hero de escritorio pesa ~120 KB servido (antes ~87 KB). El desenfoque del logo de la camisa y del llavero ya está en el archivo fuente (trazos deformes al 100%); si no convence, se retoca el original o se entrega a más resolución (escritorio 2880×1020, móvil 2400×1800).

**Hero móvil a 2400×1800 (10 nov 2026):** Raúl reemplazó también el hero móvil por una versión retocada de 2400×1800 (204 KB). Subida a Sanity (la de 1600×1200 queda huérfana). El logo "CUAUTITLÁN" y los íconos del llavero se leen al 100%. En móvil el sitio sirve solo el ancho necesario: ~55 KB en pantallas de 375 px con densidad 2 (w=750) y más en celulares de densidad 3, no los 204 KB del archivo. Con esto el hero queda con escritorio 2880×1020 (192 KB) y móvil 2400×1800 (204 KB), calidad 85.

**Prueba del hero de escritorio a 2880×1020 (10 nov 2026):** Raúl reemplazó solo `financiamiento-hero-desktop.webp` por una versión de 2880×1020 (192 KB) para probar nitidez. Subida a Sanity (la de 1920×680 queda huérfana). Al 100% el logo de la camisa ("CUAUTITLÁN") y los íconos del llavero ya se leen; servida con calidad 85 pesa ~220 KB a pantallas retina (se pide w=3840 y el optimizador entrega el máximo, 2880) y menos en pantallas normales. Queda pendiente decidir si se conserva (el hero de escritorio pesa ~5 veces el de los modelos) y si el hero móvil también necesita retoque.

**Hero reemplazado (10 nov 2026, más tarde):** Raúl cambió el hero de escritorio (105 KB) y el móvil (94 KB) por una escena nueva en la sala de exhibición (asesor y clienta con el llavero, auto blanco al fondo). Subidos a Sanity con alt actualizado; resuelve que el título pisara el llavero: a 1440 px el título termina antes del asesor, a 1100 px roza el hombro (aceptable) y en móvil el sujeto queda centrado. Las 2 imágenes anteriores del hero quedan huérfanas (borrar en la próxima auditoría).

**Imágenes cargadas (10 nov 2026):** Raúl entregó las 8 imágenes (hero escritorio 1920×680 de 55 KB, hero móvil 1600×1200 de 60 KB y 6 tarjetas 1400×400 de 85 a 109 KB) en `Secciones/Financiamiento/imagenes/`, todas con el prefijo `financiamiento-` (se renombraron las 6 tarjetas). Se subieron a Sanity con la CLI (campos `heroDesktop`, `heroMobile` e `imagen` de cada plan) junto con textos alternativos que describen cada foto (antes tenían nombres de modelos supuestos). Verificado en localhost: las 7 `<img>` salen de Sanity, 0 rotas. Los placeholders de `public/images/financiamiento/` quedaron como respaldo gris (solo se ven si se borra una imagen en el Studio). Observaciones de Raúl pendientes de decidir: el título del hero pisa el llavero en pantallas de ~1440 px (opción: reexportar el hero con la escena 8 a 10 % más a la derecha) y las tarjetas pesan más que el objetivo de ~70 KB (opción: reexportar a calidad 70 a 75).

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (99)

### Mantenimiento — cuarta depuración de imágenes huérfanas en Sanity (76 borradas)

A pedido de Raúl se auditaron las imágenes sin referencia en Sanity y se borraron **76** (2.5 MB): Negro 360° del Corolla (16), del Corolla HEV (16) y de la Sienna HEV (18), Mostaza 360° del Prius (16), Azul 360° anterior de la Tacoma (8), y los destacados anteriores del Prius y de la Tacoma (1 y 1). Antes de borrar se confirmó que ninguna tenía referencias (consulta `count(*[references(^._id)]) == 0`) y la lista coincidía con las 76 auditadas. Resultado: **2,645 imágenes en uso y 0 huérfanas**. Sin cambios de código.

## 2026-11-10 — Raúl (Claude Sonnet 5.5) (98)

### Cambiado — Azul Humo en la Tacoma (reemplaza al Azul) y en la Tacoma HEV (nuevo), y nueva imagen del destacado de la Tacoma

Raúl entregó el 360° de **Azul Humo** de la Tacoma (8 ángulos de 1200×800 webp, en `Imagenes por Modelo/tacoma/360/azul-humo`) para sustituir al Azul (cobalto) que estaba. Se subieron las 8 imágenes a Sanity con la CLI y se reemplazó el color en su misma posición (cuarto lugar): label **"Azul Humo"** (como la ficha) y hex `#2F6B91`, tomado de las fotos (la mediana de la carrocería es un azul petróleo, no el cobalto `#2A3A96` anterior). Verificado en localhost: botón "Azul Humo" con foto propia. Las 8 fotos del Azul anterior quedan huérfanas en Sanity (se borran en la próxima auditoría). `JSON Modelos/tacoma.json` sincronizado. Con esto la Tacoma solo difiere de su ficha en Bronce y Negro (sin 360°). Pendiente: subir a `main` para verlo en vivo.

**Tacoma HEV:** Raúl también entregó el 360° de **Azul Humo** de la Tacoma HEV (16 ángulos de 1200×800 webp, en `Imagenes por Modelo/tacoma-hev/360/azul-humo`). Subido con la CLI e insertado tras Grafito (orden de la ficha de la TRD Sport 4x4), hex `#2F6B91` (el mismo de la Tacoma, la mediana de las fotos da un tono equivalente). Ahora son 6 colores y solo falta Azul Pacífico (TRD Pro, sin 360°). Verificado en localhost. `JSON Modelos/tacoma-hev.json` sincronizado.

**También:** Raúl reemplazó la imagen del **destacado** de la Tacoma (`tacoma-destacado.webp`, 1200×800, 150 KB: una Tacoma TRD Sport roja de frente por un camino de terracería, para el destacado "Manejo · Control y potencia en cada trayecto"). Subida con la CLI y puesta en `imagenDestacado` (publicado directo). La imagen anterior queda huérfana en Sanity (se borra en la próxima auditoría). Verificado en localhost.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (97)

### Cambiado — se quita Gris (Woodland) del RAV4 HEV y se agrega Blanco Perlado al Corolla HEV

- **RAV4 HEV:** se borró **Gris (Woodland)** (la ficha no lo lista; toyota.mx sí). Quedan 9 colores. Respaldo de los colores previos en el scratchpad de la sesión.
- **Corolla HEV:** Raúl entregó el 360° de **Blanco Perlado** (16 ángulos de 1200×800 webp, fotos propias distintas al Blanco, en `Imagenes por Modelo/corolla-hev/360/blanco-perlado`). Se subieron a Sanity con la CLI y se insertó el color junto a Blanco: hex `#F0EDE8` con borde (el del Corolla). Esto revierte la decisión previa de no agregarlo (entrada 94), que se tomó porque las fotos de toyota.mx eran idénticas a las del Blanco; las de Raúl sí son distintas. El Corolla HEV queda con **6 colores, igual que su ficha 2027**. `disenoTexto` pasó de "cinco" a **"seis"** colores (Sanity y `JSON Modelos/`).
Verificado en localhost: los 6 botones del Corolla HEV, Blanco y Blanco Perlado con fotos distintas, y el RAV4 HEV sin Gris (Woodland). `JSON Modelos/` de ambos sincronizados. Se ve en el sitio en vivo hasta el siguiente deploy.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (96)

### Agregado y cambiado — Blanco en el 360° de la Sienna HEV y se quita el Negro (queda con 6 colores)

Raúl entregó el 360° de **Blanco** de la Sienna HEV (18 ángulos de 1200×800 webp, en `Imagenes por Modelo/sienna-hev/360/blanco`). Se subieron las 18 imágenes a Sanity con la CLI y el color se insertó en `coloresExterior` junto a Blanco Perlado (después de Azul Oscuro, que sigue siendo el primero): hex `#FFFFFF` con borde, como el Blanco de los demás modelos. Verificado en localhost: aparece el botón y Blanco y Blanco Perlado muestran fotos distintas. La ficha 2026 lo listaba (versiones LE y XSE) y toyota.mx no. **Se borró también el Negro** (a pedido de Raúl; la ficha no lo listaba y toyota.mx sí): la Sienna HEV queda con **6 colores** (Azul Oscuro, Blanco, Blanco Perlado, Gris metálico, Rojo, Cemento), igual que la ficha. `disenoTexto` de la Sienna HEV no menciona el número de colores, no hubo que corregirlo. `JSON Modelos/sienna-hev.json` sincronizado. Se ve en el sitio en vivo hasta el siguiente deploy.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (95)

### Agregado — Plata y Negro en el 360° del Camry HEV (ahora 7 colores)

Raúl entregó las fotos 360° de **Plata** y **Negro** del Camry HEV (16 ángulos de 1200×800 webp cada uno, en `Imagenes por Modelo/camry-hev/360/plata` y `/negro`). Se subieron las 32 imágenes a Sanity con la CLI y se insertaron en `coloresExterior` siguiendo el orden de la ficha: Blanco, Blanco Perlado, **Plata**, Gris Metálico, Grafito, **Negro**, Rojo. Hex elegidos contra las fotos: Plata `#A9AEB1`, Negro `#111111` (ambos sin borde). Verificado en localhost: los 7 colores aparecen y Plata y Negro muestran fotos propias. Sigue sin agregarse el Azul Cósmico (bi-tono XSE) porque no hay 360°.
**Textos que dependían del número de colores** (`disenoTexto`, corregidos en Sanity y en `JSON Modelos/`): Camry HEV "cinco" a **"siete"** colores; Corolla "siete" a **"seis"** y Corolla HEV "seis" a **"cinco"**, por los Negros borrados esa misma mañana (entrada 94). `JSON Modelos/` de Corolla, Corolla HEV y Prius sincronizados con Sanity (sin Negro/Mostaza) y el de Camry HEV con los 7 colores. Se ve en el sitio en vivo hasta el siguiente deploy.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (94)

### Documentado — GR Supra descartado y revisión de colores del 360° contra fichas y toyota.mx

- **GR Supra y GR Supra Final Edition descartados** (toyota.mx ya no los muestra en su menú): el catálogo de 24 modelos es el definitivo.
- **Revisión de colores** pedida por Raúl (que el 360° tenga los mismos colores que cada ficha técnica). Sin cambios de código ni de Sanity. Se compararon los colores de las 27 fichas PDF con el 360° de los 24 modelos: 10 coinciden exactos y 14 difieren. Se verificó contra la lista "Colores disponibles" de cada página de toyota.mx: **el 360° coincide con toyota.mx en los 24 modelos** (única diferencia: el Rojo de la Tacoma HEV, agregado a propósito). Las diferencias son entre las fichas PDF y toyota.mx. Informe completo en Obsidian (`revision-colores-vs-fichas.md`). 
- **Decisión de Raúl:** los modelos con ficha **2027** (Corolla, Corolla HEV, Prius, Hilux, GR Yaris) deben tener los mismos colores que su ficha; lo que sobra se borra y lo que falta se genera. Hecho en Sanity (publicado): se borró **Negro** del Corolla, **Negro** del Corolla HEV y **Mostaza** del Prius (respaldo de los colores previos en el scratchpad de la sesión). Quedan Corolla con 6 colores, Corolla HEV con 5 y Prius con 5. Hilux y GR Yaris ya coincidían. El **Blanco Perlado del Corolla HEV** (la ficha lo lista para la XLE HEV) **no se agrega**: sus 16 fotos en toyota.mx son idénticas a las del Blanco, así que Raúl decidió dejar el Corolla HEV con 5 colores.
- **Renombrados para igualar la ficha** (Sanity y `JSON Modelos/`): Avanza "Negro" pasa a **"Negro Metálico"** y GR Yaris "Gris" pasa a **"Gris Metal"** (tal cual lo escribe la ficha). Los demás nombres distintos (Tacoma, Tundra HEV) se dejan como toyota.mx. Los cambios se ven en el sitio hasta el siguiente deploy.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (93)

### Cambiado — "Modelos similares" ahora muestra modelos de la misma categoría y precio cercano

A pedido de Raúl, la sección "Modelos similares" (al final de cada página de modelo) dejó de mostrar tres modelos casi al azar (17 de los 24 tenían `orden = 99` y los otros 7 estaban vacíos, así que siempre salían Yaris Sedán, 4Runner HEV y Avanza). Regla nueva en `getModelosSimilares()` de `lib/sanity/queries.ts`: (1) primero modelos de la **misma categoría**, del más cercano en precio al que se está viendo; (2) si la categoría no alcanza para 3 (Gazoo Racing solo tiene 2 modelos), se completa con modelos de otras categorías, también por cercanía de precio; (3) nunca incluye el modelo actual; (4) los 3 elegidos se muestran de menor a mayor precio. El campo `orden` ya no interviene en esta sección (sigue en `getModeloDestacados`). Sin cambios de diseño ni de Sanity.
Verificado en localhost: Corolla Cross muestra Raize, Corolla Cross HEV y RAV4 HEV; Yaris Hatchback, Yaris Sedán, Corolla y Yaris Sedán HEV; Tacoma, Hilux, Hiace y Tacoma HEV; GR Yaris, GR Corolla más Highlander HEV y RAV4 PHEV.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (92)

### Cambiado — los modelos del menú se ordenan por precio, como en toyota.mx

A pedido de Raúl, el menú de modelos sigue el orden de toyota.mx, verificado por precio. Se revisó primero cómo lo hace Toyota: en cada categoría (Sedanes & Hatchbacks, Suv's & Minivans, Pickup's & Comerciales, Toyota Gazoo Racing e Híbridos) los modelos van **de menor a mayor precio**. En nuestro sitio, en cambio, `getModelos()` ordenaba por el campo `orden` de Sanity, que valía 99 en 17 modelos y estaba vacío en 7, así que el orden era casi arbitrario.
`getModelos()` en `lib/sanity/queries.ts` ahora usa `order(precioDesde asc, nombre asc)`. Como esa consulta alimenta el mega-menú de escritorio, el acordeón móvil y el catálogo `/modelos`, los tres quedan ordenados por precio, y como el orden sale del precio, **se reordena solo cuando Toyota cambia un precio**. El campo `orden` se conserva (lo siguen usando "Modelos similares" y los destacados de la portada).
Verificado en localhost, en las 5 categorías del menú de escritorio y del móvil: mismo orden y mismos precios que toyota.mx (7, 10, 5, 2 y 13 modelos) y precios ascendentes en todas; el catálogo `/modelos` en "Todos" muestra los 24 de menor a mayor. La única diferencia con toyota.mx es que allá también están GR Supra y GR Supra Final Edition (no son de nuestros 24).
**Verificado también en producción** (deploy `6ba006b`, READY): las 5 categorías del menú de escritorio tienen el mismo orden que toyota.mx y precios ascendentes, y el catálogo `/modelos` muestra los 24 de menor a mayor (de Yaris Hatchback a Sequoia HEV). Queda sin tocar el orden de "Modelos similares" (tres modelos según el campo `orden`, casi arbitrario), anotado como mejora opcional en PROYECTO.md.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (91)

### Cambiado — nueva imagen del destacado del Prius

A pedido de Raúl se reemplazó la imagen del destacado del **Prius** (`prius-destacado.webp`, destacado "Conectividad · Connected Technologies") por una mano sosteniendo un teléfono con la app de Toyota abierta en un Prius ("Remoto", "Mantén pulsado para activar"). 1200×800, 36 KB (antes 188 KB). Publicado directo en Sanity, sin cambios de código; el sitio en vivo la muestra con este push. La imagen anterior quedó sin referencias en Sanity (pendiente de la próxima auditoría de huérfanas).

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (90)

### Documentación — resumen priorizado de lo que falta, con el catálogo de 24 modelos completo

A pedido de Raúl, antes de compactar la conversación, se documentó todo lo que queda por hacer. `PROYECTO.md` ahora abre la sección "Pendiente" con un **"Resumen de lo que falta"** en siete bloques: (A) lo necesario para lanzar (dominio, quitar el bloqueo de `robots.ts`, sitemap, reemplazar el WordPress, pruebas mobile y Core Web Vitals, y dos hallazgos de esta revisión: **el documento `configuracion` no existe en Sanity** y **hay 0 promociones**), (B) formularios y CRM, (C) seguridad, (D) mejoras técnicas no urgentes (incluida la revalidación Sanity a sitio en vivo, con lo que pasó con el CDN de Sanity el 9 de noviembre), (E) mantenimiento recurrente (precios, fichas nuevas y auditoría de huérfanas), (F) decisiones abiertas de Raúl (qué modelos vende realmente Cuautitlán, GR Supra, HEX dudosos, acceso a Vercel) y (G) documentación que mantener. Se marcaron como hechos cuatro pendientes viejos que ya estaban resueltos (PDF de ficha técnica, carga de los 24 modelos y la estructura de versiones, que aparecía dos veces).
Misma lista en Obsidian (`pendientes-del-proyecto.md`) y en la memoria de Claude (`project_pendientes_al_9_nov_2026`). Además se corrigió el `CLAUDE.md` del proyecto y su copia espejo `00 proyecto.md`, que decían "6 de 24 ya publicados" y "pendiente inmediato: dividir el Corolla"; ahora dicen que los 24 están publicados y apuntan a la lista de pendientes. Sin cambios de código ni de contenido.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (89)

### Cambiado — el campo `anio` queda como dato interno y así se explica en el Studio

Tras quitar el año del SEO y de la página (CHANGELOG 88), el campo `anio` de Sanity dejó de usarse en el sitio (solo lo trae la consulta de `lib/sanity/queries.ts`). Raúl eligió **conservarlo como dato interno** en lugar de quitarlo: sirve para saber de qué año modelo es la información publicada de cada modelo y detectar cuándo Toyota saca una ficha nueva (así se vio con Corolla y Corolla HEV, publicados como 2026 con ficha vigente 2027). En `sanity/schemaTypes/modeloType.ts` el campo ahora se llama **"Año modelo de la ficha (solo interno)"** y lleva una descripción que aclara que no se muestra ni en el sitio ni en SEO y que hay que actualizarlo cuando cambie la ficha. Sigue siendo obligatorio. Sin cambios de contenido ni de lo que ve el visitante.
Antes de decidirlo, Raúl pidió comprobar si **toyota.mx menciona el año en sus páginas de modelo**: se revisaron las 24 páginas (HTML tal como lo sirve el sitio). No hay año en el título (solo el nombre del modelo, ej. "Corolla"), y tampoco hay meta descripción, etiquetas Open Graph ni datos estructurados (JSON-LD) en ninguna. En el texto visible solo aparece en 2 páginas, en frases sueltas y no como etiqueta: 4Runner HEV ("4Runner 2025 combina lo último en ingeniería…", 2 veces) y Yaris Sedán HEV (una "búsqueda sugerida" con "Nuevo Yaris Sedán HEV 2026"). O sea, toyota.mx no usa el año como dato de la página, lo que confirma la decisión de no mostrarlo.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (88)

### Cambiado — el año deja de aparecer en SEO y en la página; Corolla y Corolla HEV alineados con su ficha 2027

Raúl recordó que en SEO se había decidido no mencionar el año. Se revisó: el **título de la pestaña** ya iba sin año desde el 23 de octubre (`<Nombre> | Toyota Cuautitlán`), pero la **descripción para buscadores** (`seoDescripcion`) llevaba año en los 24 modelos (formato `Toyota <Nombre> 2026. …`, que había quedado en el README junto con la regla de no poner precios sin ser una decisión suya explícita), la sección de versiones mostraba **"Versiones 2026"** y los datos estructurados para Google emitían `vehicleModelDate`. Raúl pidió quitarlos, por la misma razón por la que se quitaron los precios: un año en lo que muestra Google envejece (Corolla y Corolla HEV decían 2026 y su ficha vigente es 2027).
- **Sanity (publicado directo):** las 24 `seoDescripcion` pasan a `Toyota <Nombre>. <Frase>. Cotiza en Toyota Cuautitlán.` (el Prius, que tenía otra redacción, a "Conoce el nuevo Prius: …"); ninguna supera 160 caracteres ni conserva un año. Se **borró el valor guardado de `seoTitulo`** en los 19 modelos que lo tenían (13 con año y "Versiones y Precios", 6 con el formato nuevo): el campo seguía oculto y sin efecto, pero ensuciaba los datos. El campo queda oculto en el schema.
- **Código:** `app/modelos/[slug]/page.tsx` muestra la etiqueta "Versiones" a secas (antes `Versiones ${anio}`) y `lib/structured-data.ts` ya no emite `vehicleModelDate` en el JSON-LD. `anio` se conserva en Sanity solo como dato interno (ya no se muestra ni se emite en ningún lado). Verificado en las 24 páginas locales: ningún año en título, descripciones, Open Graph, datos estructurados ni texto visible (solo el "© 2026" del pie, que es del sitio).
- **Corolla y Corolla HEV (ficha MY27, septiembre de 2026):** se comparó la ficha 2027 contra la 2026 y contra lo publicado. Los datos técnicos son idénticos; el equipo cambia en antena tipo aleta de tiburón (todas las versiones, no se menciona en ningún texto), **Connected Services** nuevo en todas y **cargador inalámbrico Qi de 10 W** solo en XLE y SE (Corolla) y XLE HEV. Por indicación de Raúl: `anio` pasa a **2027** en los dos modelos, se agrega **Connected Services** ("Safety Connect, Remote Connect, Service Connect y Drive Connect") a `seguridadItems` de los dos (8 a 9 ítems) y el **cargador Qi de 10 W solo en la tarjeta XLE CVT** (6 a 7 ítems, en los dos documentos porque el carrusel está duplicado; no en SE CVT ni XLE HEV, cuyas tarjetas ya tienen 8). Nota: la página de toyota.mx aún muestra el equipo de 2026 (sin Connected Services ni la antena nueva); el dato sale de la ficha.
- Sincronizados los 24 JSON de `JSON Modelos/` (y los de Corolla y Corolla HEV con los cambios de arriba) y el README (formato de `seoDescripcion` sin año y la regla "ningún texto de SEO lleva año").

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (87)

### Agregado — fichas técnicas (PDF) subidas a Sanity y conectadas a los botones de los 24 modelos

Cierra el pendiente de las fichas (campo `fichasTecnicas` y botones ya existían desde CHANGELOG 65 y 66; faltaban los archivos). **27 PDF** (los 24 modelos, con dos fichas en Tacoma HEV, 4Runner HEV y Tundra HEV) subidos con la CLI de Sanity y vinculados a cada modelo: en los 9 modelos que ya tenían entradas registradas sin archivo (Hilux, Hiace, Tacoma, GR Yaris, GR Corolla, Sequoia HEV, y las dos fichas de Tacoma HEV, 4Runner HEV y Tundra HEV) solo se adjuntó el archivo a su entrada; a los 15 restantes se les creó la entrada con su nombre. Publicado directo, como acordado para cambios de contenido pedidos explícitamente.
**Antes de subirlas, Raúl pidió unificar los nombres** y se adoptó el estilo de Toyota: `Ficha_Tecnica_<MODELO>_<AA>_web.pdf`, con el nombre del modelo como se llama en el sitio, en mayúsculas y sin abreviaturas (`YARIS_HB` pasó a `YARIS_HATCHBACK`, `YARIS_SD` a `YARIS_SEDAN`, `SIENNA` a `SIENNA_HEV`, `SEQUOIA` a `SEQUOIA_HEV`) y con `Ficha_Tecnica_` siempre con T mayúscula (dos archivos traían `tecnica`). 7 archivos renombrados, el registro "nombre original → nombre nuevo" quedó en Obsidian (`nombres-fichas-tecnicas.md`). Para Corolla y Corolla HEV había una ficha `_26` y una `_27`: toyota.mx enlaza hoy las `_27`, así que se usaron esas y las dos `_26` se movieron a la Papelera.
Verificado: las 27 URL de Sanity responden 200 como PDF y con el tamaño correcto, y en las 24 páginas locales los 27 botones llevan enlace a su PDF y **ninguno conserva `href="#"`**. Sin cambios de código. El sitio en vivo muestra los botones con este push.
Pendientes que dejó este trabajo: Corolla y Corolla HEV están publicados como modelo 2026 y su ficha vigente es 2027 (comparar el contenido); el Tundra HEV en toyota.mx todavía enlaza `Ficha_tecnica_TUNDRA_HV_25_web.pdf`, más antigua que la que usamos; y los archivos de esta tanda deben revisarse en la próxima auditoría de huérfanos.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (86)

### Corregido — precios de 4 modelos alineados con toyota.mx

A pedido de Raúl se revisaron los precios de los 24 modelos contra toyota.mx (la lista de modelos y la página de cada modelo con todas sus versiones, leídas el 9 de noviembre de 2026). **20 modelos ya coincidían** (precio "desde" y de cada versión). Los 4 que no, porque Toyota subió precios después de la carga, se corrigieron en Sanity y se publicaron directo:
- **Yaris Sedán** (y su par **Yaris Sedán HEV**, que lleva las mismas 6 tarjetas): "desde" $327,700 → $330,700 y $450,000 → $453,000 en el HEV; Base MT $330,700, Base CVT $345,700, S MT $355,800, S CVT $370,800, S Hi CVT $406,800 y HEV $453,000 (+$3,000 en todas).
- **Camry HEV**: "desde" $625,600 → $629,400; LE HEV $629,400, XSE HEV $709,500, XSE Bi-tono HEV $719,500 y XLE HEV $764,500 (+$3,800 a +$3,900).
- **Raize**: XLE CVT $404,900 → $407,900 y XLE CVT Bi-Tono $418,200 → $421,200 (la XLE MT y el "desde" $390,400 no cambiaron).
Se comprobó después que Sanity y toyota.mx dan los mismos números en los 4 modelos. También se sincronizaron los JSON de `JSON Modelos/` de esos modelos y la tabla de precios de `catalogo-de-modelos.md` en Obsidian (que además traía el Hiace en $732,200 en vez de $739,000; el sitio ya tenía el correcto). Sin cambios de código. Los precios del sitio solo salen de `precioDesde` y de `versiones[].precio` (ningún texto de modelo menciona precio), así que no hay otros lugares que cambiar. El sitio en vivo los muestra con este push.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (85)

### Mantenimiento — tercera auditoría de imágenes huérfanas en Sanity (113 borradas)

Con el catálogo completo (24/24) se hizo la tercera ronda de limpieza (las dos anteriores habían borrado 34). Se buscaron las imágenes sin ningún documento que las referencie (incluidos borradores): **113 huérfanas, 4.1 MB**, el 4% de las 2,742 que había (99.6 MB). Raúl confirmó el borrado y se eliminaron con la CLI de Sanity, con un seguro que aborta si el número encontrado no coincide con el esperado; borradas 113 de 113, sin fallos.
Eran: **106 del 360° del Yaris Sedán** subidas el 16 de septiembre (versiones antiguas: las que usa el sitio, con los mismos nombres de archivo y más ligeras, se subieron el 23 de septiembre), los heros desktop antiguos de **Highlander HEV, Sienna HEV y 4Runner HEV**, las tarjetas antiguas de **Yaris Sedán HEV y Prius**, y las dos reemplazadas el mismo día (tarjeta del Tundra HEV y destacado de la Tacoma HEV). Antes de borrar se comprobó que ninguna estaba escrita a mano en el código del repo.
Resultado: **2,629 imágenes, todas en uso y 0 huérfanas**. Sin efecto en el sitio (nada las usaba) y sin cambios de código. Todas conservan su original en `Imagenes por Modelo/`. Queda pendiente repetir la auditoría después de subir las fichas técnicas y de cualquier reemplazo de imágenes.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (84)

### Agregado — GR Corolla publicado en Sanity (24 de 24 modelos: catálogo completo)

Vigésimo cuarto y último modelo del catálogo (slug `gr-corolla`, documento `gr-corolla-modelo`), segundo de la categoría **Toyota Gazoo Racing**, año 2026 (ficha MY26, febrero de 2026). **Una sola versión**, "GR Corolla", $975,000 M.N. (ni el sitio ni la ficha le dan nombre de versión); la sección va centrada y sin carrusel.
Motor 1.6 L de 3 cilindros con turbo, interenfriador y subradiador, **296 HP y 295 lb-pie**, **transmisión automática de 8 velocidades** (el GR Yaris es manual) y tracción GR-FOUR con bloqueo de diferencial (LSD); cajuela de **503 L** y 5 pasajeros. Barra de íconos: Motor "Turbo · 296 HP", Transmisión "Automática · 8 vel.", Tracción "GR-FOUR AWD" y Cajuela "503 L". Rendimiento en una fila, AT 13.40 km/l.
Hero **"Un deportivo con espíritu de competencia."** (el primer texto, "Un hatchback deportivo con lugar para cinco.", no convenció por hablar del espacio y no de la emoción). Destacado **"Desempeño"** ("Potencia que responde al instante"): Raúl decidió que el tema de los dos GR es el desempeño, y el texto se apoya en la automática de 8 velocidades porque el motor y la tracción son los mismos que los del GR Yaris; se descartaron "Tecnología", "Transmisión" y "Tracción". Imagen: el GR Corolla rojo en movimiento por una calle de noche.
Toyota Safety Sense con **solo 4 componentes** (PCS, LKA, LTA y AHB, sin la Alerta de Cambio de Carril), control de crucero con radar "All Speed Range" (como lo escribe la ficha), monitoreo de punto ciego con alerta de tráfico cruzado y asistente de salida segura, 7 bolsas de aire y sensores de estacionamiento (estos últimos solo en toyota.mx).
**3 colores** con **17 (Blanco), 18 (Gris) y 18 (Rojo) ángulos de 360°**, igual que la API de toyota.mx. HEX aprobados tras un comparativo visual contra la foto: Blanco `#E5E7EA` con borde (blanco plateado, más frío que el `#F5F5F5` de otros modelos), Gris `#45474B` y Rojo `#BD0C28`.
**Galería de 6 exteriores y 5 interiores** (excepción al patrón 6 + 6, confirmada por Raúl: solo hay 5 fotos; son de toyota.mx y tres muestran mph y °F de la versión de EE. UU., aceptado). 70 imágenes subidas con la CLI de Sanity; la imagen de rendimiento (primer plano del botón GR START/STOP) se comprimió de 172 a 98 KB con calidad 55 y sin canal alfa, sin diferencia visible; los heros ya venían ligeros (103 y 134 KB).
Una ficha técnica registrada sin archivo ("GR Corolla"). Publicado con confirmación de Raúl y revisado en local (14 imágenes sin rotas, sin errores en consola); el sitio en vivo lo muestra con este push. Ruta de toyota.mx: `/modelos/gr/gr-corolla/`. Con este modelo los 24 del catálogo quedan publicados; siguen las tareas de cierre (subir las fichas técnicas, auditar imágenes huérfanas y revisar que ningún botón quede con `href="#"`).

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (83)

### Cambiado — nueva imagen del destacado de Tacoma HEV y nueva tarjeta del Tundra HEV

A pedido de Raúl se reemplazaron dos imágenes ya publicadas en Sanity (sin cambios de código):
- **Tacoma HEV, imagen del destacado** (`tacoma-hev-destacado.webp`): ahora es una Grafito jalando un remolque con un cuatrimoto en un camino de terracería, que acompaña mejor el título "Fuerza híbrida para cargar y remolcar" (antes era la Grafito parada en la nieve). 1200×800, 140 KB.
- **Tundra HEV, tarjeta** (`tundra-hev-tarjeta.webp`): nueva foto de la versión Platinum en plata sobre fondo claro; la tarjeta se usa en el catálogo y en "Modelos similares". 1200×675, 41 KB.
Raúl nombró primero `yaris-sedan-tarjeta.webp` como segunda imagen, pero fue un error: ese archivo no había cambiado desde septiembre (idéntico al de Sanity) y no se tocó. Las imágenes anteriores de Tacoma HEV y Tundra HEV quedan sin referencias en Sanity (pendientes para la próxima auditoría de huérfanas). Publicado directo, como acordado para cambios de contenido pedidos explícitamente; el sitio en vivo lo muestra con este push.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (82)

### Agregado — GR Yaris publicado en Sanity (23 de 24 modelos)

Vigésimo tercer modelo (slug `gr-yaris`, documento `gr-yaris-modelo`), el primero de la categoría **Toyota Gazoo Racing**, año 2027 (ficha MY27). **Una sola versión**, "Aero Performance Package", $898,200 M.N. (la tabla técnica de la ficha la llama "Circuit Package" y el equipo y la Tabla A "Aero Performance Package"; manda el nombre del sitio). Con una sola versión la sección va centrada y sin carrusel.
Motor 1.6 L de 3 cilindros con turbo e intercooler, **296 HP y 295 lb-pie**, transmisión manual de 6 velocidades, tracción **GR-FOUR con bloqueo de diferencial (LSD)** y modos NORMAL, ECO y SPORT. Barra de íconos: Motor "Turbo · 296 HP", Transmisión "Manual · 6 vel.", Tracción "GR-FOUR 4WD" y Modos de manejo "3 modos". Rendimiento en una fila, MT 13.80 km/l.
Destacado **"Desempeño"** ("Un 1.6 L que se siente de más") con una foto del cockpit (palanca manual, volante GR y asientos deportivos); se descartaron "Tracción" y "Aerodinámica" (esta última ya la cubre la galería exterior y es el tema de toyota.mx). No se usaron los "5.2 seg" de toyota.mx porque no dice el rango.
Toyota Safety Sense con **solo 4 componentes** (PCS, LKA, LTA y AHB, sin la Alerta de Cambio de Carril) y control de crucero con radar "High Speed Range"; se anotó tal cual en vez de igualarlo a otros modelos.
**3 colores** (Blanco `#F5F5F5` con borde, Gris `#45474B` y Rojo `#BD0C28`, los tres reutilizados) con **35 ángulos de 360°** cada uno, no 16 (así los sirve toyota.mx; en los tres hay 2 o 3 fotogramas traseros casi iguales). **Galería solo exterior** (6 imágenes): el GR Yaris no tiene galería interior en toyota.mx y el sitio oculta la pestaña "Interior" si no hay fotos.
117 imágenes subidas con la CLI de Sanity (105 de 360°, 6 de galería, 5 sueltas y 1 de versión con fondo transparente); los heros ya venían ligeros (108 y 113 KB) y no se comprimieron. Una ficha técnica registrada sin archivo ("GR Yaris"). Publicado con confirmación de Raúl y revisado en local (14 imágenes sin rotas, sin errores en consola); el sitio en vivo lo muestra con este push. Ruta de toyota.mx: `/modelos/gr/gr-yaris/`.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (81)

### Agregado — Tacoma HEV publicada en Sanity (22 de 24 modelos)

Vigésimo segundo modelo (slug `tacoma-hev`, documento `tacoma-hev-modelo`), la versión híbrida del par con Tacoma, año 2026, desde $1,167,500 M.N. Mismas **7 versiones en carrusel** que la Tacoma (par con carrusel duplicado; las imágenes de versiones se reutilizaron por referencia, sin duplicar archivos).
Sistema híbrido: motor 2.4 L de 278 HP más motor eléctrico de 48 HP, **326 HP** y **465 lb-pie** de potencia y torque totales (el 2.4 L solo da 317 lb-pie), caja automática de 8 velocidades y 4WD con caja reductora. Barra de íconos: Motor "Híbrido · 326 HP", Tracción "4WD", Capacidad de carga "765 kg" y Remolque "2,699 kg".
Destacado **"Potencia"** ("Fuerza híbrida para cargar y remolcar", cierre "La Tacoma más potente de la línea"): se descartó "Energía" (toma de 120 V y 2,400 W) por no ser relevante en una pickup robusta, y "Cabina premium" y "Todoterreno" por parecerse al Tundra HEV y al 4Runner HEV. Los datos de potencia y torque son idénticos en las fichas de la TRD Sport Premium y la TRD PRO.
**Contenido enfocado en la TRD Sport Premium**, a pedido de Raúl (la TRD PRO casi nunca hay en inventario): las fotos son de la Sport Premium (con emblema Toyota al frente; la TRD PRO lleva la palabra TOYOTA en la parrilla) y la TRD PRO aparece como versión y mención breve.
**5 colores** de 16 ángulos de 360°: Blanco Perlado `#F0EDE8`, Grafito `#4A4D5A`, Plata `#BEBFC1`, Blanco/Negro (bi-tono `#F5F5F5` + `#000000`) y **Rojo `#BD0C28`** al final. El configurador de toyota.mx solo muestra 4, pero su API `viewCarColor` sirve el Rojo (16 ángulos) y la ficha de la Sport Premium lo lista; Raúl pidió incluirlo (la galería es toda roja). El Azul también existe en la API, pero no se agregó.
97 imágenes subidas con la CLI de Sanity (5 sueltas, galería 6 + 6 y 5 × 16 de 360°); heros comprimidos a calidad 70 (179→132 y 149→114 KB, sin diferencia visible a 100%). La galería interior 06 es el cofre con el motor (aceptado). Rendimiento en una fila (AT, 12.90 km/l).
Dos fichas técnicas registradas sin archivo ("Tacoma HEV" y "Tacoma TRD PRO HEV"; botones "Ficha Técnica Tacoma HEV" y "Ficha Técnica Tacoma TRD PRO HEV"). Publicado con confirmación de Raúl y revisado en local (27 imágenes sin rotas, sin errores en consola); el sitio en vivo lo muestra con este push. Ruta de toyota.mx: `/modelos/hibridos/tacoma-hev/`.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (80)

### Agregado — Tacoma publicada en Sanity (21 de 24 modelos)

Vigésimo primer modelo (slug `tacoma`, documento `tacoma-modelo`), la versión de gasolina del par con Tacoma HEV, año 2026. **7 versiones en carrusel**, las mismas que mostrará Tacoma HEV (par con carrusel duplicado): SR 4x2 $779,500, SR 4x4 $849,500, TRD Sport 4x2 $909,900, TRD Sport 4x4 $979,900, TRD Off Road 4x4 $1,119,100, TRD Sport Premium 4x4 HEV $1,167,500 y TRD PRO 4x4 HEV $1,377,900.
Motor 2.4 L de 228 HP (SR) o 278 HP (TRD Sport y TRD Off Road), caja automática de 8 velocidades y 4WD part time con caja reductora en las versiones 4x4. Barra de íconos: Motor "Hasta 278 HP", Tracción "2WD / 4WD", Capacidad de carga "Hasta 684 kg" (679 / 654 / 684 según la versión) y **Remolque "2,722 kg"** (primera pickup mediana con la cifra en su ficha; usa el ícono `remolque`).
Destacado **"Manejo"** ("Control y potencia en cada trayecto"): se descartaron "terreno difícil" (se parecía al 4Runner HEV), "carga" (al Hilux), "uso diario" y "luz y visibilidad". Seguridad con 8 ítems comunes a las 5 versiones de gasolina (Toyota Safety Sense con Alerta de Cambio de Carril y DRCC Full Speed Range).
Rendimiento en **4 filas** como las muestra toyota.mx ("AT 2WD" 12.69, "AT 4WD" 11.71, "AT TRD 2WD" 12.31 y "AT TRD 4WD" 11.47 km/l), sin asignarlas a versiones concretas. 5 colores con **8 ángulos de 360°**; HEX reutilizados salvo Azul `#2A3A96` (el cobalto del Tundra HEV) y Grafito `#45474B`.
64 imágenes subidas con la CLI de Sanity; heros comprimidos con calidad 55 (345→219 y 382→241 KB; no se llegó a ~140 KB porque la escena de río y grava es muy densa) y destacado 171→112 KB. Las versiones SR 4x2/4x4 y TRD Sport 4x2/4x4 comparten imagen de dos en dos (aceptado), y la TRD Off Road sale plateada aunque la ficha la da solo en Bronce (viene de la tarjeta de toyota.mx).
Una ficha técnica sin archivo ("Tacoma", botón "Descargar Ficha Técnica"). Publicado con confirmación de Raúl y revisado en local; el sitio en vivo lo muestra con este push.
Tacoma HEV queda con su borrador en `JSON Modelos/tacoma-hev.json` (aprobado en estructura, sin cargar a Sanity) y solo el 360° (4 colores de 16 ángulos). Ruta de toyota.mx: `/modelos/pickup/tacoma/` (la HEV vive en `/modelos/hibridos/tacoma-hev/`).

### Cambiado — la tabla de rendimiento se compacta cuando tiene 4 o más filas

A pedido de Raúl: con 4 filas con aclaración, la tabla de Transmisión/Rendimiento de la Tacoma medía unos 520 px y alargaba la sección. `app/modelos/[slug]/page.tsx` ahora usa una versión compacta **solo cuando hay 4 o más filas** (hoy únicamente la Tacoma): la aclaración ("2WD", "TRD 4WD") va en la misma línea que "AT", menos espacio vertical por fila y en el encabezado, y el número rojo conserva sus 32 px. Se activa por los datos, sin campo nuevo en Sanity.
Medido a 1280 y a 375 px: Tacoma 521→325 y 569→349 px; Tundra HEV, Sequoia HEV, 4Runner HEV, Hilux, RAV4 HEV y Yaris Sedán, idénticos a antes. Documentado en `SISTEMA-DE-DISENO.md` (sección 8).

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (79)

### Agregado — Tundra HEV publicado en Sanity (20 de 24 modelos)

Vigésimo modelo (slug `tundra-hev`, documento `tundra-hev-modelo`), sin par de motorización, año 2026. 4 versiones en carrusel: Limited HEV $1,494,000, TRD Off Road HEV $1,520,200, Platinum HEV $1,660,500 y TRD PRO HEV $1,695,400.
**437 HP de potencia total (V6 biturbo de 3.5 L más motor eléctrico), la más alta del catálogo**, transmisión automática de 10 velocidades y 4WD Part-Time con caja reductora.
Barra de íconos: Motor "Híbrido · 437 HP", Tracción "4WD", Capacidad de carga "Hasta 730 kg" (730 en Limited, TRD Off Road y TRD PRO y 710 en Platinum, leído de la tabla de la ficha) y Bolsas de aire "8".
Destacado "Una cabina para viajes largos" (asientos de cubo con calefacción y ventilación en las 4 versiones, aire de 2 zonas, pantalla de 14", conectores y 14 portavasos). Rendimiento 11.40 km/l como toyota.mx, una sola fila sin distinguir versión.
Seguridad con 10 ítems, entre ellos el Control de Estabilidad del Remolque y el monitoreo de presión de llantas; el Toyota Safety Sense del Tundra no incluye Alerta de Cambio de Carril (LDA).
6 colores con 16 ángulos de 360° (Azul, Blanco, Rojo, Gris, Negro y Plata); HEX nuevos Azul `#2A3A96` y Plata `#A5A7AB`, el resto reutilizados. Galería 6 exteriores + 6 interiores.
117 imágenes subidas con la CLI de Sanity; heros comprimidos (195→139 y 184→128 KB). La imagen de la TRD PRO está en otro ángulo que las otras tres versiones (aceptado).
**Dos fichas técnicas sin archivo** ("Tundra HEV", que cubre Limited, TRD Off Road y Platinum, y "Tundra TRD PRO HEV"), igual que el 4Runner HEV: los dos botones se ven sin enlace hasta subir los PDFs al final.
Publicado con confirmación de Raúl y revisado en local antes de subir; el sitio en vivo lo muestra con este push.

## 2026-11-09 — Raúl (Claude Sonnet 5.5) (78)

### Seguridad — Next.js, Zod y cabeceras (sin cambios de contenido ni de diseño)

Raúl preguntó si el sitio usa PHP. **No:** es Next.js (Node) con Sanity y Vercel; no hay archivos `.php`, ni `composer`, ni WordPress. Al revisar la parte técnica, `npm audit` marcó que Next.js 16.2.9 tenía avisos de seguridad (algunos críticos: ejecución remota de código en el optimizador de imágenes y en `next/og`, entre otros) y que Zod (dependencia directa) permitía agotar la memoria con datos enormes.
- **`next` 16.2.9 → 16.4.5** (versión exacta, sin `^`) y **`zod` → `^4.6.7`**. Con eso `next`, `sharp` y `zod` dejan de aparecer en la auditoría (de 36 avisos a 33: 2 críticos y 14 altos restantes, todos de las herramientas de Sanity y de compilación, no del servidor público).
- **Cabeceras de seguridad** en `next.config.ts`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy` (cámara, micrófono y pagos desactivados). Se apagó `X-Powered-By`. **No** se agregó `Content-Security-Policy` a propósito: puede bloquear imágenes, scripts o el `/studio` si queda mal escrita; si se agrega, primero en modo Report-Only.
- **Verificación antes de subir:** se tomó la "huella" (texto, imágenes, enlaces, datos estructurados y metadatos) de las 25 páginas en producción y del código nuevo: **125 comparaciones, 0 diferencias**. Además: compila (33 rutas), el visor 360° cambia de color, el carrusel y los nombres alineados siguen igual, el menú funciona, las rutas de formulario siguen rechazando datos inválidos (400) y el `/studio` muestra el inicio de sesión como en producción.
- Respaldo de `package.json` y `package-lock.json` previos en la carpeta temporal de la sesión; si algo fallara, Vercel conserva el despliegue anterior y se puede revertir el commit.
- No se corrió `npm audit fix` a ciegas (actualizaría muchas dependencias internas); queda pendiente, opcional, el salto a Sanity 6 (cambio mayor) para limpiar los avisos de las herramientas del Studio.

## 2026-11-01 — Raúl (Claude Sonnet 5.5) (77)

### Cambiado — hex de los colores de los modelos 1 a 12 revisados contra las fotos del 360°

Los hex que venían de toyota.mx son marcadores genéricos (casi todos los rojos `#FF0000` o `#F90406`, casi todas las platas `#E3E4E5`, y el grafito y el gris metálico del Camry y del Corolla iguales) y no se parecían a los autos. Se compararon uno por uno con las fotos de cada color (hojas en `Revision HEX/`) y se corrigieron en Sanity, publicado directo, en 10 modelos:
Avanza, Camry HEV, Corolla, Corolla Cross, Corolla Cross HEV, Prius, Raize, Yaris Hatchback, Yaris Sedán y Yaris Sedán HEV. Corolla HEV y RAV4 HEV no cambiaron (ya estaban razonablemente bien).
**Alta confianza:** Yaris Hatchback "Gris" `#808080` → `#2F3E66` (el auto es azul marino); Camry "Grafito" → `#7D7977` y "Gris Metálico" → `#5C616A`; rojos puros → `#BD0C28` (Avanza, Corolla Cross, Prius, Yaris Sedán, Yaris Hatchback Escarlata, Corolla Cross HEV); Blanco Perlado crema `#EAE6CA` → `#F0EDE8` (Corolla Cross, Prius, Yaris Sedán); Prius Mostaza `#DE8A18` y Azul Oscuro `#1B4A8C`.
**Confianza media:** platas más oscuras (`#BEBFC1` en Avanza, Corolla Cross, Raize, Yaris Sedán y Corolla Cross HEV; `#8C98A3` en Prius; `#A5AEBA` en Yaris Hatchback), Corolla Cross gris `#6E7B8E` y azul `#3A74AE`, Prius gris `#52626D`, Raize rojo `#CC0A18` y gris `#707070`, Corolla gris metálico `#5C616A`, Yaris Hatchback Cemento `#9AA4A5`, Yaris Sedán gris `#5F6368` y Escarlata `#C4161C`, Yaris Sedán HEV rojo `#E8132B` y escarlata `#CC0A18`.
Se ajustó también `necesitaBorde` (Blanco Perlado `#F0EDE8` y Plata `#BEBFC1` con borde). Valores aproximados, elegidos visualmente. Sin cambio de código.

## 2026-10-29 — Raúl (Claude Sonnet 5.5) (76)

### Pendiente anotado — revisar los HEX de los modelos 1 a 12

Raúl pidió dejar anotado como pendiente revisar los hex de los colores de los modelos donde no se hizo, desde el 1 hasta el 12. En los modelos 13 a 19 los hex se midieron contra las fotos del 360°; en los primeros 12 no se hizo de forma sistemática. Sin cambio de contenido ni de código: solo documentación (ver `PROYECTO.md`).

## 2026-10-29 — Raúl (Claude Sonnet 5.5) (75)

### Cambiado — hero del Hiace más corto

El subtítulo del hero del Hiace ("La van para tu negocio, con una versión para cada forma de trabajar.", 68 caracteres) se partía en tres líneas en pantalla. Raúl eligió "Hecha para mover tu negocio." (28 caracteres) entre varias variantes. Contenido publicado en Sanity; sin cambio de código.

## 2026-10-29 — Raúl (Claude Sonnet 5.5) (74)

### Cambiado — tres retoques de textos y de la tarjeta de "Modelos similares"

1. **Galería del Corolla HEV:** el título "El auto más vendido del mundo" (eslogan de Toyota para el Corolla) pasa a "Conoce el Corolla HEV por dentro y por fuera".
2. **Textos de seguridad con plantilla** ("Equipo de serie en las N versiones, sin excepciones."): se renovaron con datos propios en Raize, Corolla Cross, Corolla Cross HEV y RAV4 HEV (títulos y textos nuevos; contenido ya publicado en Sanity).
3. **Descripción corta en "Descubre otras opciones":** la tarjeta de "Modelos similares" (dentro de `app/modelos/[slug]/page.tsx`) ahora muestra la descripción corta debajo del nombre, a dos líneas y con el espacio de dos líneas reservado (`min-h-10`) para que el precio quede alineado entre tarjetas.
   `getModelosSimilares` (`lib/sanity/queries.ts`) trae ahora `descripcionCorta`. Revisado en escritorio (las 19 páginas: tarjetas alineadas) y en móvil. Es el único cambio de código; el resto es contenido.

## 2026-10-29 — Raúl (Claude Sonnet 5.5) (73)

### Cambiado — reescritura de textos de los modelos 1 a 12 (los que conservaban textos de toyota.mx)

Revisión campo por campo contra las páginas de toyota.mx de los 12 primeros modelos. El **Prius** y la **Corolla Cross** ya estaban en la línea (sin textos copiados salvo el nombre de función Toyota Safety Sense). En los otros 10 se reescribieron en Sanity (cambio de contenido,
publicado directo) los textos idénticos o casi idénticos al sitio: "Muévete, ahorra y contribuye", "Seguridad es mi segundo nombre" con "Una fama internacional…", los textos de galería "Te brindamos la mejor tecnología…" y varios heroes, títulos de Diseño, de galería y de destacado.
Criterio: título corto con actitud y texto con un dato real y un beneficio, en la línea de los sedanes (Prius). Etiqueta "Modo Ahorro" → "Eficiencia" donde se reescribió el rendimiento. Se tocaron: Yaris Sedán, Yaris Sedán HEV, Yaris Hatchback, Corolla, Corolla HEV (solo seguridad), Camry HEV, Avanza, Raize, Corolla Cross HEV y RAV4 HEV.
Las descripciones cortas del Yaris Sedán y del Camry HEV se separaron del hero (el hero lleva la idea de marca y la descripción corta los datos). Se mantienen los nombres de función (Toyota Safety Sense, Connected Services, "Beyond Zero") y la primera frase "Más que un sedán, es un Toyota Yaris.". Sin cambio de código.
Hallazgo: la descripción corta solo se ve en el catálogo `/modelos` y no en "Descubre otras opciones" (esa tarjeta es otra, dentro de `page.tsx`); agregarla ahí queda pendiente de que Raúl lo apruebe.

## 2026-10-29 — Raúl (Claude Sonnet 5.5) (72)

### Agregado — Hiace publicado en Sanity (19 de 24 modelos)

Décimo noveno modelo (slug `hiace`, documento `hiace-modelo`), sin par de motorización, año 2026. 3 versiones en carrusel: Ventanas $739,000, Panel $765,800 y 12 Pasajeros $833,300 (nombres cortos). Sin Toyota Safety Sense.
Barra de íconos: Motor "Hasta 277 HP", Pasajeros "Hasta 12", Capacidad de carga "Hasta 1,130 kg" y Volumen de carga "Hasta 9.3 m³". Capacidad de carga por versión (1,130 / 1,125 / 925 kg, ficha). Destacado "Al servicio de tus pasajeros"
(la 12 Pasajeros). Rendimiento con la versión de cada fila: MT (Gasolina) 8.30 km/l en Ventanas y 12 Pasajeros, MT (Diesel) 7.82 km/l en Panel. **2 colores (Blanco y Plata) con 24 ángulos de 360°** (no 16); la Plata es solo de la 12 Pasajeros, pero no se comenta
en el sitio (para eso está la ficha). 68 imágenes subidas con la CLI de Sanity; heros comprimidos (162→138 y 143→120 KB). Un solo botón de ficha técnica, sin enlace todavía. **Primer modelo con los textos de sección propios desde el inicio**, en la línea de los sedanes.

### Cambiado — reescritura de textos de los modelos 13 a 18 (RAV4 PHEV, Highlander HEV, Sienna HEV, 4Runner HEV, Sequoia HEV y Hilux)

En esos seis modelos el subtítulo del hero, la frase inicial de la intro, el título de Diseño, los textos de galería, el título del destacado y el título y texto de rendimiento eran idénticos a toyota.mx (comprobado campo por campo contra las páginas del sitio).
Raúl pidió seguir la línea de los sedanes (Prius, Yaris): título corto con actitud y texto con un dato real y un beneficio. Se reescribieron en Sanity (cambio de contenido, publicado directo) con datos ya publicados de cada modelo (km/l, HP, bolsas de aire, Toyota Safety Sense),
y también los títulos y textos de seguridad, que repetían una misma plantilla. RAV4 PHEV solo cambió hero, rendimiento y texto de seguridad (sin galería, y "Connected Services" se queda como nombre de función). Hilux pasa de "Modo ahorro" a "Eficiencia". Sin cambio de código.

## 2026-10-26 — Raúl (Claude Sonnet 5.5) (71)

### Agregado — Hilux publicado en Sanity (18 de 24 modelos)

Décimo octavo modelo (slug `hilux`, documento `hilux-modelo`), sin par de motorización, **año 2027** (el de la ficha). 4 versiones de doble cabina en carrusel: Doble Cabina Base $570,900,
SR $620,900, Diesel MT $720,900 y DSL AT MHEV $880,900. Pickup, así que no lleva Toyota Safety Sense (ni toyota.mx ni la ficha lo mencionan). Barra de íconos: Motor "Hasta 201 HP",
Tracción "2WD / 4WD", Capacidad de carga "Hasta 810 kg" y Bolsas de aire "7". **La capacidad de carga varía por versión** y viene de GQ México y El Economista (6 de agosto de 2026,
coinciden entre sí): Base y SR 810 kg, DSL MT 770 kg y DSL AT MHEV 765 kg; solo el 810 kg está también en toyota.mx. Raúl decidió tomarla como hecho; cada tarjeta lleva la suya.
Destacado "Placer y negocios, el espacio perfecto" (batea de 1 m³ con 4 ganchos, 120 V y caja fría en la DSL AT MHEV, cargador inalámbrico, cámara de reversa y USB C; se descartó
"Herencia Dakar" por considerarlo poco decisivo para la compra, aunque se queda en la descripción corta y la intro). La tracción de las diesel dice solo "4WD" (el sitio dice "permanente"
y la ficha "part time"). Rendimiento igual que toyota.mx (Diesel AT 14.20, Diesel MT 14.30, Gasolina MT 9.89 km/l), sin aclarar versión. Las tarjetas muestran el motor y la potencia
en una sola línea ("... y 164 HP" en Base y SR; "... y 201 HP @ ..." en las diesel). 7 colores de 16 ángulos de 360° (hex medidos contra las fotos: Azufre `#C6963B`, Gris `#5C616A`,
Plata `#BEBFC1`, Rojo `#BD0C28`, Blanco `#F5F5F5`, Blanco Perlado `#F0EDE8`); los fotogramas repetidos de Blanco (14 = 15) y Negro (15 = 16) ya vienen así de toyota.mx. Galería 6 + 6.
133 imágenes subidas con la CLI de Sanity; se comprimieron los dos heros y dos fotos de galería (192→136, 176→123, 237→125 y 224→107 KB). Un solo botón de ficha técnica, sin enlace todavía.

### Cambiado — nombres largos de versión alinean las tarjetas

`components/modelo/VersionesCarousel.tsx`: cuando el nombre de alguna versión ocupa dos líneas (ej. "Doble Cabina DSL AT MHEV"), todos los nombres del mismo grupo (escritorio, móvil o
layout centrado) toman esa altura, de modo que precios y listas quedan alineados. Se mide lo renderizado, no el largo del texto. Revisado en 18 páginas y 7 anchos (375 a 1440 px): en
1280 y 1440 px solo cambia el Hilux; entre 900 y 1100 px también alinea tarjetas que ya estaban desalineadas en Sienna HEV, Camry HEV, Raize y RAV4 HEV. Donde los nombres caben en una
línea el resultado es idéntico al anterior.

## 2026-10-26 — Raúl (Claude Sonnet 5.5) (70)

### Agregado — Sequoia HEV publicado en Sanity (17 de 24 modelos)

Décimo séptimo modelo (slug `sequoia-hev`, documento `sequoia-hev-modelo`), sin par de motorización. 2 versiones: Limited 2WD HEV $1,735,000 y Platinum 4WD HEV $1,901,100
(sección de versiones centrada, sin carrusel). Sistema híbrido de 389 HP (la mayor potencia del catálogo), hasta 8 pasajeros, tracción 2WD / 4WD (la Limited es la única
de tracción trasera del catálogo) y capacidad de arrastre de hasta 4,210 kg. Barra de íconos: Motor, Pasajeros, Tracción y **Remolque** (el ícono nuevo de la entrada 69;
Bolsas de aire sale de la barra porque ya aparece en Seguridad). Destacado "Es tu aliada en cualquier maniobra" (cámara 360°, sensores, asistencia de arrastre en reversa y
capacidad de arrastre; la foto es la pantalla de la cámara 360°, con textos en inglés, decisión de Raúl). Rendimiento por tracción: 12.70 km/l (2WD, Limited) y 11.50 km/l (4WD,
Platinum). 7 colores de 16 ángulos de 360°; los hex del sitio no coincidían con las fotos y se reutilizaron los ya acordados en otros modelos (Azul `#304180`, Rojo `#BD0C28`,
Gris `#5C616A`, Plata `#BEBFC1`, Blanco Perlado `#F0EDE8`). Galería de 6 exteriores y 3 interiores (se cuentan solo 3). Las dos imágenes de versiones son el mismo archivo
(decisión de Raúl). Un solo botón de ficha técnica, sin enlace todavía (los PDFs se suben al final). 128 imágenes subidas con la CLI de Sanity; el documento se creó como
borrador, se verificó contra el JSON y se publicó con confirmación de Raúl. Revisado en localhost: carga sin errores ni imágenes rotas. Se fusiona a `main` junto con la rama
`icono-remolque` (entrada 69), que el modelo necesita para dibujar el ícono.

## 2026-10-24 — Raúl (Claude Sonnet 5.5) (69)

### Agregado — ícono `remolque` (capacidad de arrastre)

Nuevo ícono de línea en `components/ui/HighlightIcon.tsx` y nueva opción "Remolque / capacidad de arrastre" en la lista de íconos de `caracteristicas`
(`sanity/schemaTypes/modeloType.ts`). Dibujado a partir de un ejemplo de Raúl (bola de enganche con collarín abierto sobre un soporte), sin los tres
destellos del ejemplo y con el soporte cerrado en el lado derecho (opción A de cuatro que se compararon). Mismo trazo que el resto del set (36 px,
`strokeWidth` 1.0). El set pasa de 10 a 11 íconos. Todavía no lo usa ningún modelo: está pensado para la capacidad de arrastre del Sequoia HEV
(4,210 kg) y los futuros Tacoma y Tundra. Sin cambio visible en el sitio hasta que un modelo lo elija. `SISTEMA-DE-DISENO.md` actualizado.

## 2026-10-24 — Raúl (Claude Sonnet 5.5) (68)

### Cambiado — nuevo hero desktop en Highlander HEV, Sienna HEV y 4Runner HEV

Raúl reemplazó en sus carpetas el `*-hero-desktop.webp` de cuatro modelos. En Sanity ya existían tres (Highlander HEV, Sienna HEV y
4Runner HEV): se subieron las imágenes nuevas con la CLI (1920×680), se actualizó `heroDesktop` de cada documento y se publicó. Antes de subirlas
se comprimieron las dos más pesadas, con respaldo de los originales: 4Runner HEV 271 → 159 KB y Sienna HEV 176 → 134 KB; la del Highlander
(123 KB) se subió tal cual. El **Sequoia HEV** también tiene hero desktop nuevo (152 KB, 1920×680), pero ese modelo todavía no existe en Sanity: la
imagen queda en su carpeta (`Imagenes por Modelo/sequoia-hev/`) para cuando se construya. Las tres imágenes anteriores quedan huérfanas en Sanity
(sin referencia); se limpian en la próxima auditoría de assets huérfanos. Verificado en local: las tres páginas cargan con el hash del hero nuevo.
Este commit solo registra el cambio y dispara el deploy que lo refleja (las páginas de modelo son estáticas).

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (67)

### Cambiado — sección "Versiones" centrada en los modelos con 1 o 2 versiones

Con una sola versión (RAV4 PHEV) o dos (4Runner HEV, Prius, Avanza y Highlander HEV) el carrusel dejaba las tarjetas pegadas a la
izquierda con mucho espacio vacío. Raúl comparó tres opciones en una página de prueba temporal (hoy, tarjetas centradas con el título a la
izquierda, y todo centrado) y eligió la **C**: título, subtítulo y tarjetas centrados, y las tarjetas un poco más anchas (360 px la sola, 340 px
cada una si son dos, frente al cuarto del ancho de la fila que tienen hoy). `VersionesCarousel.tsx` ya no renderiza flechas, puntos ni
contador en ese caso, y `app/modelos/[slug]/page.tsx` centra el encabezado de la sección cuando `versiones.length <= 2`. **En móvil** las tarjetas
quedan apiladas, de ancho máximo 360 px, en vez de deslizarse. Los modelos con 3 o más versiones (Raize, Yaris Hatchback, Corolla Cross,
Sienna HEV, Corolla y los demás) conservan el carrusel de siempre. Verificado en local: 1, 2, 3, 4 y 6 versiones, escritorio y móvil, sin errores
en consola. Se borró la página temporal de comparación.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (66)

### Cambiado — las fichas técnicas se pueden registrar sin archivo, para ver los botones antes de subir los PDFs

A pedido de Raúl, el 4Runner HEV ya muestra sus **dos botones** de ficha técnica ("Ficha Técnica Limited HEV" y "Ficha Técnica TRD Pro HEV",
lado a lado en escritorio y apilados en móvil) **sin enlace**: el archivo PDF de cada ficha pasó a ser **opcional** en el schema
(`fichasTecnicas[].archivo`), y la página muestra el botón de toda ficha que tenga `nombre`, con `href="#"` mientras no haya archivo. El
documento del 4Runner (`4runner-hev-modelo`) se parchó y se publicó con las dos fichas por nombre. Los demás modelos siguen mostrando su
único botón sin enlace. Cuando se suban los PDFs al final, solo hay que adjuntar el archivo a cada entrada (y crear las entradas de los
modelos con una sola ficha). Verificado en local: dos botones en el 4Runner con `href="#"`, y Sienna y Corolla con su botón único como
antes.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (65)

### Agregado — botones de ficha técnica: soporte para varias fichas por modelo (los PDFs se suben después)

Hasta hoy el botón "Descargar Ficha Técnica" de la página de modelo tenía `href="#"` en todos los modelos. Ahora el esquema de
Sanity tiene un campo `fichasTecnicas` (lista de objetos con `nombre` y un archivo PDF), la consulta de `lib/sanity/queries.ts`
lo trae (`fichasTecnicas[] { nombre, "url": archivo.asset->url }`) y `app/modelos/[slug]/page.tsx` muestra **un botón por
ficha**: con una sola dice "Descargar Ficha Técnica" (el texto de siempre) y con varias dice "Ficha Técnica <nombre>" (ej.
"Ficha Técnica Limited HEV" y "Ficha Técnica TRD Pro HEV" en el 4Runner HEV), **lado a lado en escritorio y apilados en móvil**,
abriendo el PDF en una pestaña nueva. **Mientras un modelo no tenga fichas cargadas, la página conserva el botón sin enlace
(`#`) exactamente como estaba**, así que nada cambia visualmente en producción hasta que se suban los PDFs. Raúl decidió subir
los PDFs de `Fichas Tecnicas/` y enlazarlos al final, cuando todos los modelos estén publicados (hay 17 fichas para los 16
modelos publicados hoy: el 4Runner HEV tiene dos y los demás una; Tacoma HEV y Tundra HEV también tendrán dos). Verificado en
local con datos de prueba temporales (ya revertidos): dos fichas lado a lado en escritorio y apiladas en móvil, una ficha con el
texto de siempre y sin fichas el botón sin enlace.

### Cambiado — fila de rendimiento del 4Runner HEV más corta

"AT (8 velocidades)" ocupaba dos líneas a 32 px en la tabla de rendimiento. Ahora la fila dice "AT" en grande, como "CVT" y "MT" en
los demás modelos, y debajo en chico "8 velocidades · Limited HEV" y "8 velocidades · TRD Pro HEV" (campo `detalle`). Contenido
puro en Sanity, ya publicado.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (64)

### Agregado — 4Runner HEV publicado en Sanity (16º de 24)

Se publicó el borrador registrado en la entrada 63 (documento `4runner-hev-modelo`, slug `4runner-hev`), con confirmación
explícita de Raúl, y se revisó en localhost: carga completa sin errores ni imágenes rotas (17 imágenes en pantalla), con las
2 tarjetas ($1,251,700 y $1,395,300), los 5 colores con su visor 360°, la galería exterior e interior, la barra de íconos
(Híbrido · 326 HP, 4WD, 572 L, 8 bolsas), el destacado "Supera cualquier camino" y la tabla de rendimiento con
"Limited HEV 13.07" y "TRD Pro HEV 12.46 KM/L". Esta vez no se consultó la URL en producción antes de publicar, así que no
quedó un 404 en caché. Observación de diseño pendiente de decidir: el nombre de la fila "AT (8 velocidades)" ocupa dos
líneas a 32 px en la tabla de rendimiento (igual que "CVT (Convencional)" en RAV4 PHEV antes de acortarlo).

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (63)

### Agregado — 4Runner HEV cargado a Sanity como BORRADOR (16º de 24, sin publicar)

Documento `drafts.4runner-hev-modelo` (slug `4runner-hev`), creado y verificado contra el JSON pero **sin publicar**:
se publica con confirmación explícita de Raúl y solo entonces se hace la revisión en localhost y el push. Sin par de
motorización; carrusel de 2 tarjetas propias: Limited HEV $1,251,700 y TRD Pro HEV $1,395,300. 326 HP (i-FORCE MAX
2.4 L, la potencia más alta del catálogo), tracción 4WD (Limited full time, TRD Pro part time; es la primera 4x4 del
catálogo), cajuela de 572 L, 8 bolsas de aire y Toyota Safety Sense con 5 componentes. 5 colores con 18 ángulos de 360°
(Blanco Perlado, Grafito, Negro, Rojo y Azul Humo = 90 imágenes), con hex ajustados a las fotos: Blanco Perlado
`#F5F5F5` con borde, Rojo `#BD0C28` y Azul Humo `#2C475E`; la serie del **Rojo tiene los fotogramas 09 y 10 idénticos y un
salto entre el 12 y el 13, y Raúl decidió dejarla así**. Destacado "Supera cualquier camino" (todoterreno). Rendimiento
AT (8 velocidades) 13.07 KM/L en la Limited y 12.46 en la TRD Pro, usando el campo `detalle` para distinguir la versión
(toyota.mx no las distingue; la asignación la confirmó Raúl). 109 imágenes subidas con la CLI de Sanity; se comprimieron
el hero desktop, el hero mobile, el destacado y la `exterior-04` de la galería (de 220, 236, 131 y 190 KB a 134, 122, 87
y 97 KB). La ficha de la TRD Pro la agregó Raúl a `Fichas Tecnicas/`; las dos fichas (Limited y TRD Pro) difieren en
rines, distancia al piso, ángulos y suspensión. Los colores que la ficha de la TRD Pro menciona (Blanco y Azul Pacífico)
no existen en toyota.mx y no se incluyeron.

**Pendientes que quedan abiertos:**
- Publicar el 4Runner HEV en Sanity (con el "sí" de Raúl), revisar `localhost:3000/modelos/4runner-hev` y hacer el
  push con el registro de publicación.
- **Botones de ficha técnica:** el botón "Descargar Ficha Técnica" de `app/modelos/[slug]/page.tsx` tiene `href="#"` en
  todos los modelos (nunca se conectó el PDF). Raúl pidió, como tarea aparte, soportar varias fichas por modelo (el
  4Runner tiene dos: Limited y TRD Pro; Tacoma HEV y Tundra HEV también): campo en el schema con una lista de PDFs (cada
  uno con su nombre), consulta, un botón por ficha y subir los PDFs de `Fichas Tecnicas/` a Sanity.
- Siguientes modelos: Sequoia HEV (carpeta de imágenes creada), Hilux, Hiace, Tundra HEV, Tacoma, Tacoma HEV, GR Yaris y
  GR Corolla (falta su ficha técnica).

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (62)

### Agregado — Sienna HEV publicada en Sanity (15º de 24)

Slug `sienna-hev`, documento `sienna-hev-modelo`, `esHibridoElectrico: true`, primera minivan del catálogo.
Sin par de motorización: carrusel de 4 tarjetas propias (LE HEV $1,007,600, XLE HEV $1,052,200, XSE HEV
$1,162,200 y Platinum AWD HEV $1,201,800; el AWD solo existe en la Platinum). Hasta 8 pasajeros (8 en LE y XLE,
7 en XSE y Platinum con segunda fila tipo capitán), 244 HP del sistema, 10 bolsas de aire (el máximo del
catálogo) y cajuela de 867 L (la mayor). 6 colores (Azul Oscuro, Blanco Perlado, Gris metálico, Negro, Rojo y
Cemento) con 18 ángulos de 360° cada uno, salvo **Cemento con 17**: a esa serie le falta un fotograma
intermedio y Raúl decidió dejarla así (el giro da un pequeño salto). Hex ajustados a las fotos en vez de los de
toyota.mx: Blanco Perlado `#F5F5F5` con borde, Rojo `#BD0C28`, Azul Oscuro `#304180`, y Gris metálico `#999999` /
Cemento `#5C616A` intercambiados porque en las fotos el gris metálico es más claro. Galería exterior e interior de
6+6. Destacado "Conéctate con facilidad" (conectividad para los pasajeros de todas las filas; se evaluaron 6
temas). Rendimiento CVT 20.50 KM/L tal como toyota.mx. 128 imágenes subidas con la CLI de Sanity; el hero
desktop, el hero mobile, la `interior-04` de la galería y el destacado se comprimieron antes de subir (de 200,
173, 202 y 126 KB a 132, 125, 118 y 90 KB). La ficha técnica local y la página de Toyota no coinciden en varios
detalles de equipo (audio y pantalla, MID y espejo del XSE, colores, punto ciego en LE); se siguió a toyota.mx en
lo que muestra y se usó la ficha para lo que el sitio no dice. Publicado con confirmación explícita de Raúl.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (61)

### Agregado — Highlander HEV publicado en Sanity (14º de 24)

Slug `highlander-hev`, documento `highlander-hev-modelo`, `esHibridoElectrico: true`, segunda
SUV de tres filas del catálogo y la de más plazas (8 en XLE HEV, 7 en Limited HEV). Sin par de
motorización: carrusel de 2 tarjetas propias (XLE HEV y Limited HEV). Datos de la ficha técnica
MY26 y de toyota.mx; "Nightshade" que aparece en la ficha es solo una nota al pie de colores, no
una versión. 5 colores sólidos con 18 ángulos de 360° cada uno (Blanco Perlado, Azul Oscuro, Rojo,
Gris metálico y Negro); se cambió el hex de dos de ellos respecto a toyota.mx porque no se parecían
al auto de las fotos (Blanco Perlado `#F5F5F5` con borde en vez del crema `#EAE6CA`, y Rojo
`#BD0C28` en vez de `#FF0000`). Galería exterior e interior de 6+6. Destacado "Máxima comodidad
para todos" (aire de tres zonas, tercera fila, USB en segunda fila, área de carga con apertura
eléctrica), con foto de la tercera fila ocupada. Rendimiento CVT 20.75 KM/L tal como lo muestra
toyota.mx. Barra de íconos: Motor Híbrido · 243 HP, Pasajeros Hasta 8, Cajuela 454 L y Bolsas de
aire 8. 109 imágenes subidas con la CLI de Sanity. Publicado con confirmación explícita de Raúl.

**Aviso de proceso:** las páginas de modelo nuevas se generan bajo demanda al primer acceso, y si
alguien consulta la URL en producción ANTES de publicar en Sanity, Next.js guarda un 404 en caché
que dura hasta el siguiente deploy (pasó con esta página). Por eso no se debe consultar en
producción un slug que todavía no está publicado.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (60)

### Cambiado — ninguna descripción menciona el precio

Raúl pidió que las descripciones sean generales para no tener que actualizarlas cada vez que
Toyota cambie un precio. Se revisaron todos los textos de los 13 modelos publicados (intro,
descripción corta, versiones, diseño, destacado, seguridad, galería, rendimiento y las
características de cada versión): el precio aparecía únicamente en la descripción para
buscadores (`seoDescripcion`) de 12 modelos (todos menos Prius), con "M.N." o "MXN". Se
reescribieron quitando el "desde $…" y dejando el resto del texto (ej. "Toyota RAV4 PHEV 2026.
SUV híbrida enchufable con 324 HP… Cotiza en Toyota Cuautitlán."); de paso desaparece la
inconsistencia "MXN"/"M.N." que quedaba en 4 modelos (Yaris Hatchback, Yaris Sedán, Yaris Sedán
HEV y Camry HEV). Los precios viven solo en `precioDesde` y `versiones[].precio`. Contenido puro
en Sanity (publicado con confirmación explícita de Raúl); este commit solo registra el cambio y
dispara el deploy. Regla agregada al README de `JSON Modelos/`.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (59)

### Corregido — precios de Corolla y Corolla HEV actualizados a los vigentes en toyota.mx

Toyota subió recientemente las versiones de gasolina del Corolla: Base CVT $428,600 → **$435,900**,
LE CVT $458,700 → **$466,100**, XLE CVT $537,400 → **$544,900** y SE CVT $544,500 → **$552,100**
(LE HEV $524,400 y XLE HEV $576,400 sin cambio). Se actualizaron las 6 tarjetas del carrusel en
los dos documentos (`Corolla` y `Corolla HEV`, que duplican las mismas versiones) y el
`precioDesde` del Corolla ($435,900, el precio que ve el catálogo). Las descripciones para
buscadores (`seoDescripcion`) de ambos se corrigieron al mismo tiempo: la del Corolla decía
"$428,600 MXN" y ahora "$435,900 M.N."; la del Corolla HEV cambió "MXN" por "M.N." sin cambiar
su precio. Contenido puro en Sanity (sin cambio de código), así que este commit solo sirve para
disparar el deploy. Se comparó además el `precioDesde` de los otros 11 modelos contra el menú de
toyota.mx y todos coinciden. Pendiente menor: las `seoDescripcion` de Yaris Hatchback, Yaris Sedán,
Yaris Sedán HEV y Camry HEV todavía dicen "MXN" en vez de "M.N.".

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (58)

### Cambiado — RAV4 PHEV con una sola tarjeta de versión, como toyota.mx

La página del RAV4 PHEV en toyota.mx muestra únicamente su propia versión en el carrusel
(es la única excepción de los 5 pares con motorización doble, probablemente por la brecha de
precio frente al RAV4 HEV). Se había decidido no replicarla; Raúl revisó el caso y pidió
seguir a toyota.mx. El documento `rav4-phev-modelo` ahora lleva solo la tarjeta "RAV4 PHEV"
($999,000) y un `versionesTexto` propio; la página de RAV4 HEV conserva sus 5 tarjetas (4 HEV +
PHEV), igual que toyota.mx. Ajuste de `VersionesCarousel.tsx` para este caso: con una sola
versión se ocultan en escritorio las flechas, los puntos de navegación y el contador "1–1 de
1 versiones" (en móvil ya se ocultaban), y la tarjeta queda alineada a la izquierda. Los modelos
con 2 o más versiones no cambian.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (57)

### Cambiado — título de la pestaña uniforme en todos los modelos

El título de `/modelos/[slug]` ahora se genera solo como `<Nombre> | Toyota Cuautitlán`
(ej. `RAV4 PHEV | Toyota Cuautitlán`), sin año ni "Versiones y Precios" — mismo criterio que
usa toyota.mx. Antes, 6 modelos (Corolla Cross, Corolla Cross HEV, Prius, RAV4 HEV, Raize y
el nuevo RAV4 PHEV) mostraban el nombre repetido ("… | Toyota Cuautitlán | Toyota Cuautitlán")
porque su `seoTitulo` ya traía el sufijo y la plantilla de `app/layout.tsx` lo agrega otra
vez, mientras que los otros 7 no lo traían. El campo `seoTitulo` queda **oculto** en el
Studio y sin efecto (no se borraron los datos antiguos); el título de Open Graph usa el
mismo valor. Los modelos nuevos no necesitan escribir `seoTitulo`.

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (56)

### Agregado — aclaración opcional por fila en la tabla de rendimiento

Nuevo campo opcional `detalle` en cada fila de `rendimientoFilas` (schema, `queries.ts` y
`page.tsx`): se muestra debajo del nombre de la fila, en tamaño chico y gris. Lo usa RAV4 PHEV
para "CVT" + "Convencional" y "CVT" + "Modo eléctrico" (toyota.mx los llama "CVT (Modo
convencional)" y "CVT (Modo eléctrico)"; sin paréntesis y con la aclaración menor se lee más
limpio). Las filas sin `detalle` se ven exactamente igual que antes. La clave de React de cada
fila ahora incluye la aclaración, porque dos filas pueden llamarse igual ("CVT").

## 2026-10-23 — Raúl (Claude Sonnet 5.5) (55)

### Agregado — RAV4 PHEV publicado en Sanity (13º de 24, cierra el par con RAV4 HEV)

Slug `rav4-phev`, documento `rav4-phev-modelo`, `esHibridoElectrico: true`, desde $999,000
M.N. Carrusel con las mismas 5 tarjetas que RAV4 HEV (imágenes de versiones reutilizadas por
referencia). **3 colores, todos bi-tono con techo negro** (Blanco/Negro, Azul/Negro y
Bronce/Negro), visor 360° de 18 ángulos por color (54 imágenes) más hero, tarjeta, destacado y
rendimiento, todo subido con la CLI de Sanity (`sanity exec` + `client.assets.upload()`).
**Sin galería** por decisión de Raúl (la página oculta la sección sola al no haber imágenes).
Destacado: Connected Services con texto propio (para no duplicar el de RAV4 HEV) e imagen de
la app de Toyota en español. Rendimiento como lo muestra toyota.mx: CVT convencional 25.25 y
CVT modo eléctrico 83.69 KM/L. Barra de 4 íconos: Motor PHEV · 324 HP, Tracción AWD, Modos de
manejo 7, Bolsas de aire 8. El hex del Bronce se fijó en `#D8C6BE` (el DOM de toyota.mx traía
un gris que no coincide con el nombre, Raúl pidió el bronce). Contenido revisado en
`/preview-borrador` antes de cargar y publicado con confirmación explícita.

## 2026-09-25 — Raúl (Claude Sonnet 5) (54)

### Corregido — título de la tabla de rendimiento en RAV4 HEV

El encabezado de la primera columna decía "Transmisión" en todos los modelos, pero en
RAV4 HEV las filas son nombres de versión (LE / XLE, Woodland, Limited), no tipos de
transmisión — usa el mismo eCVT en toda la gama. Nuevo campo `rendimientoColumnaTitulo`
en el esquema de Sanity (por defecto "Transmisión", editable por modelo); RAV4 HEV ya
publicado con "Versión" (singular, consistente con "Rendimiento de Combustible" y con
el propio "Transmisión" al que reemplaza — cada fila es una sola versión).

## 2026-09-25 — Raúl (Claude Sonnet 5) (53)

### Cambiado — íconos de la barra de destacados, levemente más grandes

`width`/`height` de `HighlightIcon.tsx` de 32 a 36 — único lugar donde se usa el
componente en producción (barra de características debajo del Hero de cada modelo).

## 2026-09-25 — Raúl (Claude Opus 5.5) (52)

### Cambiado — rediseño del set de íconos de la barra de destacados (`HighlightIcon.tsx`)

- **Trazo más delgado en todo el set:** `strokeWidth` pasa de 1.8 a 1.0
  (actualizado en `SISTEMA-DE-DISENO.md`). Permite íconos con más detalle sin verse
  amontonados; también servirá para los íconos futuros de Financiamiento/Servicio.
- **8 íconos redibujados** a partir de ejemplos que eligió Raúl: `motor` (bloque de
  motor con tapa y cilindros), `traccion` (tren motriz con diferencial en T),
  `tecnologia` (auto visto desde arriba con ondas de sensores — antes era un escudo
  idéntico al de seguridad), `transmision` (engrane de 8 dientes), `maletero`
  (cajuela abierta vista desde atrás), `modos-manejo` (volante), `seguridad` (escudo
  con palomita) y `capacidad-carga` (pesa con "KG").
- **Ajuste menor:** `pasajeros` con las cabezas más cerca del cuerpo. `potencia` sin
  cambios.
- **Eliminados:** `autonomia`, `remolque` y `rendimiento` — ningún modelo publicado los
  usaba (verificado en Sanity). Se quitaron del componente y de las opciones del campo
  `caracteristicas.icono` en `sanity/schemaTypes/modeloType.ts`. Si un modelo futuro
  (RAV4 PHEV, Tacoma) los necesita, se dibujan de nuevo con el estilo actual.

## 2026-09-23 — Raúl (Claude Sonnet 5) (51)

### Agregado — descripciones reales de Connected Services/Technologies (Prius y RAV4 HEV)
Raúl preguntó si existía información sobre qué hace cada servicio de
conectividad (Safety/Remote/Service/Drive Connect, Drive Recorder), ya
que ambos destacados solo listaban los nombres sueltos. Se encontró una
fuente oficial que no se había revisado antes: `toyota.mx/tecnologia-
toyota/connected-services/faq` — un FAQ dedicado de Toyota México con
una pregunta "¿Qué es X?" por cada servicio.
- **Safety Connect**: asistencia en emergencias (botón SOS, notificación
  automática de colisión, asistencia en el camino, localizador de
  vehículo robado).
- **Remote Connect**: encendido/apagado remoto del motor, climatización,
  bloqueo/desbloqueo de puertas, estado del vehículo.
- **Service Connect**: recordatorios de mantenimiento y apoyo para
  agendar cita de servicio.
- **Drive Connect**: navegación en la nube (Cloud Navigation, Intelligent
  Assistant, Destination Assist).
- **Drive Recorder** (solo RAV4 HEV): cámara integrada con grabación
  continua en bucle (~90 min), eventos automáticos, exportable a USB.
- Se agregó una frase corta por cada ítem en el destacado de **Prius**
  ("Connected Technologies") y **RAV4 HEV** ("Connected Services"),
  mismo formato que el desglose de Toyota Safety Sense en otros modelos.
  Publicado directo en Sanity, sincronizado en ambos JSON. Verificado
  visualmente en local antes de subir.

## 2026-09-23 — Raúl (Claude Sonnet 5) (50)

### Agregado — Prius: nuevo destacado "Connected Technologies"
Raúl recordaba haber visto "Connected Services" en la ficha técnica del
Prius y pidió corroborarlo. Confirmado en `Ficha_Tecnica_PRIUS_27_web.pdf`
(sección SEGURIDAD): el nombre real es **"Connected Technologies"** (no
"Connected Services"), con 4 componentes — Safety Connect, Remote
Connect, Service Connect y Drive Connect — de serie en ambas versiones
(Base HEV y Premium HEV). No aparecía en ningún lado de la página.
- Reemplazó al destacado anterior ("Modos de manejo") — ya no hacía
  falta duplicarlo ahí porque ese tema se subió al bloque de 4 iconos en
  la entrada anterior (49).
- Mismo tratamiento que "Connected Services" en RAV4 HEV (eyebrow
  "Conectividad", lista con viñetas, cierre) pero con el nombre y los 4
  componentes reales de este modelo, sin inventar descripciones de cada
  Connect (no encontradas en ninguna fuente oficial).
- Publicado directo en Sanity y sincronizado en `prius.json`. Verificado
  en local antes de subir.

## 2026-09-23 — Raúl (Claude Sonnet 5) (49)

### Cambiado — Prius: ícono "Espacio" reemplazado por "Modos de manejo"
A petición de Raúl: se quitó "Espacio · 2,750mm entre ejes" del bloque de
4 iconos a favor de "Modos de manejo · 4" — mismo dato que ya es el
destacado real de la página (ECO/NORMAL/PWR/EV, "Un auto, cuatro
personalidades"), consistente con el patrón ya usado en Corolla Cross/
Corolla Cross HEV (subir el tema del destacado también al bloque de 4).
Publicado directo en Sanity y sincronizado en `prius.json`. Verificado
visualmente en local antes de subir.

## 2026-09-22 — Raúl (Claude Sonnet 5) (48)

### Cambiado — "Rendimiento" quitado del bloque de 4 iconos en todo el catálogo
Raúl preguntó si dejaría Rendimiento en los 4 modelos que ya lo usaban en
ese bloque, dado lo discutido en la entrada anterior (evitar adelantar
en el resumen de 4 lo que ya se detalla en la sección de Rendimiento más
abajo). Se aplicó el mismo criterio de forma retroactiva:
- **Corolla HEV** → Bolsas de aire · 8 (mismo dato real que Corolla
  gasolina).
- **Corolla Cross HEV** → Modos de manejo · 3 (Eco/Normal/Sport, ya
  confirmado en su propia tarjeta de versión SE HEV).
- **RAV4 HEV** → Bolsas de aire · 8 (dato ya confirmado en
  `seguridadItems`, antes descartado por ser el único modelo con ese
  ícono — ya no aplica, ahora varios modelos lo usan).
- **Yaris Sedán HEV** → Bolsas de aire · 6.
- Con esto, ningún modelo del catálogo adelanta Rendimiento en el bloque
  de 4 — regla documentada en `JSON Modelos/README.md` (sección
  `caracteristicas[]`) para los próximos 12 modelos.
- Publicado directo en Sanity (4 documentos) y sincronizado en los 4 JSON
  correspondientes. Verificado visualmente en local (RAV4 HEV, Corolla
  Cross HEV) antes de subir.

## 2026-09-22 — Raúl (Claude Sonnet 5) (47)

### Cambiado — "Pasajeros" reemplazado en 9 de los 12 modelos publicados
Raúl preguntó en qué modelos se usaba "Pasajeros" en el bloque de 4
iconos — de los 10 que lo tenían, se decidió qué hacer con 9 (Avanza se
deja igual, 7 plazas es un dato real y distintivo ahí). Se descartó
Rendimiento como reemplazo general porque cada modelo ya tiene su propia
sección de Rendimiento más abajo — adelantarlo en el bloque de 4 sería
repetir el mismo número dos veces sin agregar nada, a diferencia de otros
iconos (Motor, Tecnología, Seguridad) que sí se expanden con más detalle
en secciones posteriores.
- **Yaris Sedán** y **Raize** → Bolsas de aire · 6. Es el mínimo del
  catálogo (no distintivo por comparación), pero Raúl señaló que sigue
  siendo más relevante que Pasajeros: en un sedán/SUV compacta es obvio
  que no caben más de 5, mientras que el número de bolsas de aire no se
  puede saber a simple vista.
- **Yaris Hatchback** → Bolsas de aire · 7.
- **Corolla** y **Camry HEV** → Bolsas de aire · 8.
- **Prius** → Bolsas de aire · 7 (el caso donde más se dudó — su
  31.12 KM/L es prácticamente la identidad de marca del modelo, pero se
  respetó el mismo criterio de no adelantar Rendimiento).
- **Corolla HEV** → Modos de manejo · 4 (ECO/NORMAL/SPORT/EV, ya
  confirmado en su propia tarjeta de versión XLE HEV) — no se usó Bolsas
  de aire para no repetir el mismo dato que su hermano de gasolina (8).
- **Corolla Cross** y **Corolla Cross HEV** → Tecnología · Toyota Safety
  Sense — ya es el destacado real de ambas páginas.
- Publicado directo en Sanity (9 documentos) y sincronizado en los 9 JSON
  de `JSON Modelos/`. Verificado visualmente en local (Corolla HEV,
  Corolla Cross, Yaris Sedán) antes de subir.

## 2026-09-22 — Raúl (Claude Sonnet 5) (46)

### Corregido — imágenes 360° pixeladas del Yaris Sedán
Raúl notó que el visor 360° del Yaris Sedán (gasolina) se veía pixelado
comparado con el resto del catálogo. Confirmado por comparación de
recortes a nivel de pixel contra RAV4 HEV y Yaris Sedán HEV (mismo
tamaño de archivo, 1200×800, pero con artefactos de bloque visibles solo
en Yaris Sedán) — las 112 imágenes (7 colores × 16 ángulos) se habían
generado a partir de una fuente de baja calidad, probablemente el método
de respaldo de captura de pantalla en vez de la imagen fuente real.
- Se confirmó en toyota.mx que sí existen las imágenes fuente reales para
  este modelo (`content/dam/tmex/yaris-sedan/[color][N].jpg`), a
  resolución real de **5500×3667 px** — no hacía falta capturar pantalla.
- Re-descargadas las 112 imágenes a resolución completa y reconvertidas a
  WebP 1200×800 calidad 80 (mismo estándar del resto del catálogo),
  reemplazando los archivos locales en `Imagenes por Modelo/yaris-sedan/360/`.
- Subidas a Sanity reemplazando los 112 assets del documento `yaris-sedan`
  (mismas 16 posiciones por color, mismo orden — `_key` de cada imagen
  preservado, solo cambió el asset referenciado).
- Verificado por comparación de recorte antes/después: artefactos de
  bloque eliminados, calidad ya equivalente al resto del catálogo.
- Requiere un push a `main` para que el sitio en producción muestre los
  nuevos assets (páginas de modelo son estáticas, ver `AGENTS.md`).

## 2026-09-21 — Raúl (Claude Sonnet 5) (45)

### Corregido — Footer y catálogo, último barrido de hex directo
Raúl preguntó si ya estaba toda la documentación de diseño al día — en vez
de asumirlo, se repitió el `grep` sobre todo el repo (no solo lo ya
tocado) y aparecieron 2 archivos sin pasar por ninguna ronda anterior.
- **`Footer.tsx`**: `bg-[#1A1A1A]` → `bg-toyota-dark`, `text-[#EB0A1E]`
  (logo) → `text-toyota-red`.
- **`app/modelos/page.tsx`** (catálogo): título y pills de filtro de
  categoría (activo e inactivo) de hex directo a `text-toyota-red`/
  `text-foreground`/`bg-toyota-red`. Los pills siguen `rounded-full` — ya
  es la convención aceptada de chip, no esquina de botón/tarjeta.
- Verificado por estilos computados (`getComputedStyle`) en vez de
  captura de pantalla (panel oculto ese turno) — mismos valores de color
  exactos que antes, cero cambio visual.
- Con esta pasada, un `grep` de hex directo/`rounded-lg`/`shadow-sm` sobre
  todo `app/`+`components/` ya no encuentra nada fuera de las excepciones
  ya documentadas (formularios de muestra, chips `rounded-full`, overlay
  del mega-menú).

## 2026-09-21 — Raúl (Claude Sonnet 5) (44)

### Corregido — mega-menú de "Modelos" homologado al sistema de diseño
Cierre del pendiente que quedó documentado en la entrada anterior.
- **`Navbar.tsx`**: quitado `rounded` del botón de hamburguesa (sin efecto
  visual real, no tenía fondo visible); colores del logo, links de
  navegación y "Modelos" pasados de hex directo a `text-toyota-red`/
  `text-foreground`.
- **`ModelosMegaMenu.tsx`** (panel desktop) y **`ModelosMobileAccordion.tsx`**
  (acordeón móvil): quitado `rounded` de las miniaturas de imagen de cada
  modelo; textos a los mismos tokens de color.
- El panel flotante del mega-menú (`Navbar.tsx`) mantiene su `shadow-xl`
  a propósito — es un overlay sobre el contenido, no una tarjeta en el
  flujo normal de la página, así que la sombra sigue cumpliendo una
  función real ahí.
- Verificado visualmente: mega-menú en hover (desktop) y acordeón
  (móvil) antes de subir.

## 2026-09-20 — Raúl (Claude Sonnet 5) (43)

### Corregido — caja de rendimiento + homologación del resto de páginas del sitio
Raúl notó que la caja de Transmisión/Rendimiento en página de modelo era
el único elemento redondeado que había visto ahí — se confirmó que sí, y
de paso se encontró que el resto de páginas del sitio (fuera de modelo)
tampoco seguían `SISTEMA-DE-DISENO.md`, mismo patrón que Navbar/ModeloCard
de la entrada anterior. Raúl pidió homologar todo, aclarando que estas
páginas no son definitivas pero vale la pena de todas formas.
- **Caja de rendimiento** (`app/modelos/[slug]/page.tsx` y
  `preview-borrador`): quitado `rounded-md`.
- **Home, `/promociones`, `/cotizacion`, `/contacto`, `/cita-de-servicio`**:
  botones reales migrados a `<Button>` (home: "Ver modelos"/"Cotizar
  ahora"; promociones: "Aprovechar promoción"; contacto: "Solicitar
  cotización"); tarjetas de `rounded-lg`/`shadow-sm`/`border-gray-100` a
  `border border-[#E8E8E8]` sin sombra ni redondeo (promociones, tarjetas
  de contacto, wrapper de los formularios de cotización y cita); textos
  con hex directo (`#EB0A1E`, `#1A1A1A`) a los tokens `text-toyota-red`/
  `text-foreground`.
- **Sin tocar a propósito**: pills/badges/indicadores `rounded-full`
  (etiqueta de promoción, bullets, flechas de carrusel — convención
  distinta), inputs de los formularios de muestra, y el panel del
  mega-menú de "Modelos" en el Navbar (`rounded-lg`) — este último queda
  pendiente, documentado en `SISTEMA-DE-DISENO.md`.
- Verificado visualmente en las 5 páginas (desktop y móvil) antes de
  subir.

## 2026-09-20 — Raúl (Claude Sonnet 5) (42)

### Corregido — Navbar, ModeloCard y formularios homologados al sistema de diseño
Cierre del hallazgo de la entrada anterior (41): Raúl confirmó homologar
estas 3 piezas, aclarando que los formularios siguen siendo muestras sin
terminar (no ameritan un rediseño completo todavía).
- **Navbar**: los 2 botones "Cotizar" (desktop y móvil) ahora usan
  `<Button variant="primary">` — antes hex directo `#EB0A1E` +
  `hover:bg-red-700` + esquinas redondeadas.
- **`CotizacionForm.tsx` / `CitaForm.tsx`**: el botón de submit ("Solicitar
  cotización" / "Agendar cita") usa el mismo `<Button variant="primary">`.
  Solo el botón — los inputs del formulario no se tocaron, siguen siendo
  muestra.
- **`ModeloCard.tsx`** (tarjeta del catálogo `/modelos`): quitó
  `rounded-lg`/sombra/`border-gray-100` a favor de `border border-[#E8E8E8]`
  (mismo borde que la tarjeta de "Modelos similares"); badge de categoría
  pasó de pill sólido redondeado a contorno.
- Se ajustó `components/ui/Button.tsx` para propagar `onClick` también en
  modo `href` (antes solo funcionaba en modo `<button>`) — necesario para
  que "Cotizar" siga cerrando el menú móvil al hacer clic.
- Verificado visualmente en local (`/`, `/modelos`, `/cotizacion`,
  `/cita-de-servicio`, desktop y móvil) antes de subir — sin romper
  ninguna interacción existente.
- Queda documentada como oportunidad futura (no resuelta hoy): unificar
  `ModeloCard.tsx` con la tarjeta inline de "Modelos similares" en un solo
  componente — hoy son 2 implementaciones separadas del mismo concepto.

## 2026-09-20 — Raúl (Claude Sonnet 5) (41)

### Agregado — auditoría de diseño y componente `Button` compartido
De cara a trabajar secciones nuevas (Financiamiento, Servicio, etc.) en una
conversación aparte, se auditó si `SISTEMA-DE-DISENO.md` de verdad cubre
todo el sitio o solo página de modelo:
- **Nuevo `components/ui/Button.tsx`**: los 5 tratamientos de color/hover
  reales del sitio (primary, secondary, outline-hero, invert-red,
  invert-black) ahora viven en un componente compartido en vez de clases
  copiadas a mano. Migrados los 6 usos reales en página de modelo
  (`app/modelos/[slug]/page.tsx`, `VersionesCarousel.tsx`) — verificado
  visualmente en local, sin ningún cambio de pixel.
- **Nueva sección 7 (Íconos) en `SISTEMA-DE-DISENO.md`**: documentada la
  especificación de `HighlightIcon.tsx` (32×32, viewBox 24, stroke
  `var(--toyota-red)`, strokeWidth 1.8, trazos redondos) para que cualquier
  ícono nuevo (Financiamiento, Servicio) use el mismo estilo.
- **Hallazgo sin corregir todavía**: Navbar, `ModeloCard.tsx` (tarjeta del
  catálogo) y los formularios de muestra (`CotizacionForm.tsx`,
  `CitaForm.tsx`) usan un sistema de color/esquinas distinto y nunca
  documentado (hex directo `#EB0A1E`, `hover:bg-red-700` genérico de
  Tailwind, esquinas redondeadas) — ninguna de estas 3 piezas sigue
  realmente `SISTEMA-DE-DISENO.md` pese a que el documento decía desde el
  22 de agosto que ya era consistente en todo el sitio. Documentado en la
  sección "Pendientes" — no se corrigió porque cambia el aspecto visual de
  piezas ya en producción (el Navbar aparece en cada página), pendiente de
  confirmación antes de tocarse.

## 2026-09-20 — Raúl (Claude Sonnet 5) (40)

### Corregido — RAV4 HEV Limited HEV, spec de motor repetido sin necesidad
Raúl notó que "Potencia total del sistema · 236 HP (AWD)" se había
agregado explícito a la tarjeta de Limited HEV, pero Woodland HEV (la
versión inmediata anterior del mismo carrusel) ya anuncia el mismo dato
sin cambio — se quitó de Limited HEV. Se documentó en README.md como
excepción al criterio de "equipo heredado": a diferencia del equipo
(donde el cliente asumiría ausencia si no se anuncia), un spec de motor
ya establecido en la versión anterior no necesita repetirse si no
cambia — mismo patrón que usa toyota.mx (XLE HEV tampoco repite los 226
HP de LE HEV). El dato general del modelo sigue correcto en
`descripcion`.

## 2026-09-20 — Raúl (Claude Sonnet 5) (39)

### Cambiado — bloque de 4 iconos destacados (debajo del Hero)
Raúl cuestionó si "Pasajeros" (dato genérico, igual en casi todo el
catálogo) merecía uno de los 4 iconos principales en modelos donde no es
distintivo:
- **RAV4 HEV**: se quitaron "Pasajeros · 5" y "Capacidad de carga · 504
  kg" (única unidad en KG del catálogo, sin base de comparación) a favor
  de "Tracción · FWD / AWD" (primera SUV del catálogo con AWD disponible,
  en Woodland y Limited) y "Rendimiento · Hasta 27.70 KM/L". También se
  quitó "Bolsas de aire · 8" a favor de "Tecnología · Toyota Safety Sense
  4.0" (primer modelo del catálogo con TSS 4.0/RSA).
- **Yaris Sedán HEV**: se quitó "Pasajeros · 5" a favor de "Rendimiento ·
  29.4 KM/L" — dato ya presente en la tabla de rendimiento del modelo,
  consistente con Corolla HEV y RAV4 HEV, que ya usan Rendimiento como
  uno de sus 4 iconos. Único modelo 100% híbrido del catálogo que no lo
  tenía todavía en ese bloque.

## 2026-09-20 — Raúl (Claude Sonnet 5) (38)

### Corregido — 2 ajustes menores
- **Avanza XLE CVT**: typo "Rines de aluminio de 16x6"" → "Rines de
  aluminio de 16"" (la ficha no trae el "x6", era un error de captura).
- **RAV4 HEV** — primer caso real aplicado de la regla de texto breve
  (ver README.md): "Potencia total del sistema híbrido de [226/236] HP"
  → "Potencia total del sistema · [226/236] HP" en LE HEV, Woodland HEV
  y Limited HEV — la ficha técnica nombra esa fila solo "Potencia total
  del sistema" (sin "híbrido"), así que acortar usa el nombre real de
  Toyota, no parafraseo propio.

## 2026-09-20 — Raúl (Claude Sonnet 5) (37)

### Corregido — segunda pasada de "equipo heredado" en todo el catálogo
A partir de la lección de Yaris Hatchback (entrada 36), se revisó el
equipo completo (Exterior/Interior/Seguridad) de cada versión contra lo
anunciado en versiones más baratas del mismo carrusel, en los 9
carruseles del catálogo:
- **Yaris Hatchback S CVT**: 2 ítems más heredados de S MT sin repetirse
  en su propio resumen — "Asiento para conductor tipo cubo con ajuste
  manual de 6 direcciones" y "Conectores traseros USB tipo C (2)".
- **Corolla/Corolla HEV — XLE CVT y XLE HEV**: ambas heredan "Faros con
  encendido y apagado automático" de LE, sin repetirlo en su propio
  resumen — agregado a las 6 tarjetas correspondientes (gasolina + HEV).
- **Avanza XLE CVT**: le faltaba "Pantalla multiinformación (MID) 4.2\""
  — confirmado que LE MT no la trae en su Interior, es una mejora real
  de XLE no mencionada antes.
- **Sin hallazgos adicionales** en Corolla Cross/Corolla Cross HEV, RAV4
  HEV, Raize, Camry HEV, Prius, Yaris Sedán/Yaris Sedán HEV — revisados
  a fondo, las diferencias entre sus tarjetas ya reflejan distinciones
  reales de equipo entre versiones, no heredos sin anunciar.

## 2026-09-20 — Raúl (Claude Sonnet 5) (36)

### Corregido — refinamiento del criterio de `versiones[].caracteristicas`
Dos ajustes al criterio nuevo (entrada 35), documentados en
`JSON Modelos/README.md`:

1. **"Características Generales" puede omitir equipo real que sí está
   instalado.** Raúl encontró que Yaris Hatchback S CVT también trae
   "Faros de niebla LED" (confirmado en la sección Exterior completa de
   esa misma versión en toyota.mx) — no aparecía en su resumen de
   "Características Generales" porque ya se había introducido en S MT y
   Toyota no lo vuelve a destacar como novedad en el trim superior.
   Corregido en `yaris-hatchback.json` y en Sanity. Regla nueva: antes de
   cerrar una tarjeta, contrastar contra el equipo completo de esa
   versión (Exterior/Interior/Seguridad de la misma página, o la ficha
   técnica), no solo el resumen curado.
2. **Reglas para acortar texto largo, acotadas a 2 técnicas seguras**
   (usar una forma corta que Toyota mismo use en otra parte de la misma
   fuente oficial, o quitar una palabra redundante) — **con la excepción
   explícita de que "Android Auto" y "Apple CarPlay" siempre van
   completos**, nunca como sigla ("AA"/"ACP"), a pedido directo de Raúl:
   nadie está familiarizado con esas siglas aunque toyota.mx a veces las
   use así en su propia copy.

## 2026-09-20 — Raúl (Claude Sonnet 5) (35)

### Corregido — nuevo criterio para `versiones[].caracteristicas`, aplicado a todo el catálogo
Raúl encontró que la tarjeta "Limited HEV" de RAV4 HEV no mencionaba su
potencia (236 HP, igual que Woodland) porque toyota.mx no la lista en la
sección "Características Generales" de esa versión específica, aunque sí
la confirma su ficha técnica. Al investigar el porqué, se detectó que el
criterio usado hasta ahora (recortar a 5 ítems por tarjeta, priorizando lo
que Claude consideraba "más distintivo") era subjetivo y en algunos casos
había quitado ítems reales de toyota.mx sin justificación.

**Regla nueva, documentada en `JSON Modelos/README.md`:** cada tarjeta de
versión lleva la lista completa de "Características Generales" de
toyota.mx tal cual, sin parafrasear. Solo se puede omitir un ítem si
aparece **literalmente igual en todas las versiones** del carrusel (ej.
Toyota Safety Sense repetido en las 4 HEV de RAV4). Se puede **agregar**
un dato verificado en la ficha técnica aunque toyota.mx lo omita en la
lista de esa versión específica, si es relevante (como el caso de
potencia/AWD de Limited HEV). Tope de **8 ítems** por tarjeta (no una
meta, solo un techo).

**Auditoría completa de los 9 carruseles del catálogo (12 modelos
publicados) contra toyota.mx en vivo:**
- **Corregidos** (tenían texto truncado, parafraseado, ítems tomados de
  Interior/Seguridad en vez de Características Generales, o ítems reales
  faltantes): Yaris Hatchback, Raize, Corolla/Corolla HEV (par, la
  corrección más grande — nunca se había hecho con este rigor desde que
  se armó, incluyendo agregar 'Potencia total del sistema híbrido 138 HP'
  que no estaba en ninguna tarjeta), Corolla Cross/Corolla Cross HEV
  (par), RAV4 HEV (LE +1 ítem, XLE +3, Woodland +3, RAV4 PHEV +1, además
  de la corrección de potencia/AWD de Limited ya aplicada antes).
- **Ya estaban correctos, sin cambios:** Avanza, Prius, Camry HEV, Yaris
  Sedán/Yaris Sedán HEV (par) — coincidían exacto con toyota.mx.
- Todos los cambios publicados directo en Sanity (contenido explícito) y
  reflejados en `JSON Modelos/`.

## 2026-09-20 — Raúl (Claude Sonnet 5) (34)

### Corregido — labels de color de RAV4 HEV, formato real de toyota.mx
Raúl notó que los nombres de color en el visor 360° ("Azul Woodland",
"Blanco Woodland") no dejaban claro que "Woodland"/"Limited" es la
versión, no parte del nombre del color — podía leerse como si el color
se llamara "Azul Woodland". Se corrigieron los 10 labels de
`coloresExterior` en `rav4-hev-modelo` para replicar tal cual el formato
real de toyota.mx: nombre + versiones entre paréntesis (ej. "Azul
(Woodland)", "Negro (LE / XLE / Limited)"). De paso se corrigió un
agrupamiento erróneo: "Blanco" se había etiquetado como exclusivo de
Woodland, cuando toyota.mx lo marca compartido entre LE y Woodland
("Blanco (LE / Woodland)") — el label original del DOM ya traía esta
información completa, no hacía falta simplificarla. Publicado directo
en Sanity (cambio de contenido explícito). Forzado un redeploy con
commit vacío (`efbc30b`) ya que no había ningún cambio de código
pendiente que disparara el webhook.

## 2026-09-20 — Raúl (Claude Sonnet 5) (33)

### Agregado — RAV4 HEV publicado (décimo segundo modelo, tercero de los pares con motorización doble)
Nuevo documento en Sanity (slug `rav4-hev`, `rav4-hev-modelo`), publicado
directo sin borrador (202 imágenes: hero, tarjeta, destacado, rendimiento,
5 versiones, visor 360° de 10 colores × 18 ángulos, galería 6+6). Tercero
de los 5 nameplates con motorización doble — único donde ninguna de las
dos motorizaciones (HEV/PHEV) es 100% gasolina, así que el carrusel
duplica LE/XLE/Woodland/Limited HEV + RAV4 PHEV. **Primer modelo con
Toyota Safety Sense 4.0** (los demás traen TSS sin número o 3.0) — se
comparó el desglose real contra los modelos ya publicados y se confirmó
que agrega **RSA (Asistente de Señales de Tránsito)**, un componente que
no existía antes en el catálogo. Destacado = "Connected Services" (Safety
Connect, Remote Connect, Service Connect, Drive Connect, Drive Recorder)
en vez de TSS, por ser la primera vez que aparece este concepto — TSS 4.0
quedó documentado dentro de `seguridadItems` en su lugar. **Capacidad de
carga en KG, no en litros** (504 kg en LE) — primer modelo del catálogo
sin dato de cajuela en litros, la ficha técnica solo da peso de carga
útil. **Primer modelo con rendimiento de combustible por VERSIÓN en vez
de por transmisión** (LE/XLE 27.70, Woodland 25.30, Limited 23.20 KM/L)
— Toyota no publica este dato para RAV4 HEV ni en su página ni en su
ficha técnica (primera vez que pasa en el catálogo); Raúl autorizó una
excepción puntual usando expansion.mx y carglobe.mx como fuente, con la
aclaración explícita de que no es precedente para el resto del catálogo.
Ajuste de código compartido: la línea divisoria entre filas de la tabla
de "Rendimiento" (`app/modelos/[slug]/page.tsx`) solo funcionaba para
exactamente 2 filas (`i === 0`) — extendida a `i < longitud - 1` para
que funcione con cualquier número de filas, y sincronizada la misma
lógica en `app/preview-borrador/page.tsx` (estaba desincronizado, sin
línea divisoria en absoluto). Verificado que Yaris Sedán (2 filas) sigue
viéndose igual tras el cambio.

### Corregido — 3 hallazgos al revisar fichas técnicas ya guardadas localmente
Raúl recordó que las fichas técnicas en PDF de casi todo el catálogo ya
viven en `Fichas Tecnicas/` (carpeta del proyecto, fuera del repo) — no
hacía falta pelear con el 403 de toyota.mx para conseguirlas. Al
revisarlas de nuevo se encontraron y corrigieron 3 cosas:
1. **Corolla Cross HEV** (`corolla-cross-hev-modelo`): `seguridadItems`
   incluía BSM (Monitoreo de Punto Ciego), copiado sin verificar del
   documento gasolina gemelo — la ficha real del HEV no lo incluye. Se
   corrigió la lista completa contra la sección SEGURIDAD real (que usa
   el término "Kit de seguridad" en vez de desglosar VSC/TRAC/HAC/ABS).
2. **Corolla** (`corolla-modelo` y `corolla.json`): typo "Alarmas e
   inmovilizados" → "Alarma e inmovilizador" en `seguridadItems`.
3. **Corolla Cross** (`corolla-cross-modelo`): las versiones "SE HEV" y
   "XSE HEV" del carrusel de versiones no tenían imagen desde que se
   publicó (19 de septiembre) — pendiente hasta que existiera el
   documento Corolla Cross HEV con esas fotos. Ya publicado ese par,
   se referenciaron las mismas imágenes (sin volver a subirlas) en el
   documento de gasolina.

## 2026-09-20 — Raúl (Claude Sonnet 5) (32)

### Agregado — Corolla Cross HEV publicado (décimo primer modelo, par HEV de Corolla Cross)
Nuevo documento en Sanity (slug `corolla-cross-hev`, `corolla-cross-hev-modelo`),
publicado directo sin borrador (91 imágenes: hero, tarjeta, destacado,
rendimiento, 4 versiones, galería 6+4, visor 360° de 4 colores × 18
ángulos). Cierra el segundo de los 5 nameplates con motorización doble
del catálogo (después de Corolla/Corolla HEV) — mismas 4 versiones que
Corolla Cross (LE, XLE, SE HEV, XSE HEV) duplicadas en el carrusel de
ambos documentos. **Sistema híbrido de 196 HP combinados** (toyota.mx no
desglosa cilindrada, y la ficha técnica en PDF no se pudo descargar —
bloqueada por WAF/Cloudflare del sitio en todos los intentos, 403 tanto
por `curl` como por navegación directa). Cajuela de 349 L (menor a los
434 L del gasolina, por la batería) — **no se dejó como destacado**: al
compararla contra las SUV's ya publicadas (Avanza 498 L, Raize 369 L,
Corolla Cross 434 L) resultó ser la más baja del catálogo, así que en su
lugar el cuarto ícono de la barra es Rendimiento (25.88 KM/L). **4
colores, todos bi-tono, sin ningún sólido** (Rojo/Negro, Azul/Negro,
Blanco/Negro, Plata/Negro) — confirma lo documentado al construir el
Corolla Cross de gasolina. Destacado con Toyota Safety Sense (5
componentes, incluye "Control Crucero Full Speed Range", que no aparece
en el documento de gasolina). Intro reescrita 2 veces con Raúl: la
primera versión era demasiado técnica (HP, KM/L, transición automática,
cajuela) y tenía un dato incorrecto (afirmaba la misma versatilidad de
carga que el gasolina); se corrigió con un ángulo de uso real (tráfico
diario + fin de semana) y la transición eléctrico/gasolina descrita de
forma sensorial en vez de como dato duro. Texto de "Diseño" también
reescrito — la primera versión usaba una tarjeta *highlight* real de
toyota.mx (defensas/espejos abatibles) que Raúl marcó como genérica, sin
vender nada; se cambió por iluminación BI-LED (de serie en las 4
versiones, dato real y distintivo).

### Documentado — nuevo rango de caracteres para `disenoTexto`
Al construir Corolla Cross HEV se encontró que `disenoTexto` sí tiene un
tope duro en el schema de Sanity (`validation: r.max(160)`, antes sin
regla explícita en el borrador) — dos documentos ya publicados lo
excedían (Corolla Cross 177, Corolla Cross HEV en su primer borrador
173). Se acordó con Raúl un rango de **120-160 caracteres** (agregado a
`JSON Modelos/README.md`) — además de respetar el tope, sirve para
"engordar" los modelos que quedaron muy cortos (86-103 caracteres) por
valor de SEO, pendiente de aplicarse al resto del catálogo.

## 2026-09-19 — Raúl (Claude Sonnet 5) (31)

### Cambiado — 3 íconos de la barra de destacados rediseñados
Raúl reportó que el ícono nuevo de "Bolsas de aire" (cojín con
pliegues) no se entendía — se probaron varias alternativas (escudo con
estrella, airbag con estallido, cinturón diagonal) comparadas en un
artefacto visual antes de decidir; quedó un **escudo simple**, sin
elementos extra. De paso se corrigieron dos íconos más: **"Pasajeros"**
se veía como un símbolo de infinito por el arco de hombros compartido
entre las dos cabezas — ahora son dos personas con arcos separados.
**"Maletero"** parecía una tarjeta de crédito — se probó primero un
auto de perfil con la cajuela abierta (inspirado en una referencia de
Raúl), pero a 32px con trazo fino se veía ilegible; se descartó a favor
de una **maleta simple**. Los 3 aplican automáticamente a los 10
modelos publicados (código compartido en `HighlightIcon.tsx`, no
Sanity).

### Cambiado — "Maletero" renombrado a "Cajuela"
A pedido de Raúl (término más común). Corregido en los 3 documentos de
Sanity que lo usaban (Avanza, Raize, Corolla Cross) y en sus JSON
locales correspondientes. Documentado como convención en
`JSON Modelos/README.md` para los modelos siguientes.

## 2026-09-19 — Raúl (Claude Sonnet 5) (30)

### Corregido — deploy de Vercel que no se disparó (webhook fallido)
Raúl notó que el ícono nuevo de "Bolsas de aire" no aparecía en
`toyotacuautitlan.vercel.app/modelos/corolla-cross`, aunque el
contenido de texto (9 bolsas, intro nueva) sí se veía actualizado.
Diagnóstico: en el dashboard de Vercel (pestaña Deployments) se
confirmó que el commit `0c84b57` (el que traía el ícono y publicaba
Corolla Cross) **nunca llegó a desplegarse** — el último deploy exitoso
era el commit anterior (`41f5416`). El contenido de texto sí se veía
"actualizado" porque la página se genera bajo demanda en el primer
request (ruta dinámica sin `dynamicParams: false`) consultando Sanity
en vivo, pero usando el código del último deploy real, sin el ícono
nuevo. Se confirmó que el push sí había llegado bien a GitHub
(`origin/main` en `0c84b57`) — el fallo fue puntual del webhook
GitHub→Vercel. Se forzó un nuevo deploy con un commit vacío (`a323797`)
y esta vez sí se disparó correctamente; verificado que el ícono ya
aparece en el HTML servido en vivo. Se revisó también
`Project Settings → Git` en Vercel (repo conectado sin errores,
eventos `deployment_status`/`repository_dispatch` activos) — sin
hallazgos, se confirma que fue un fallo aislado del webhook, no un
problema de configuración persistente.

## 2026-09-19 — Raúl (Claude Sonnet 5) (29)

### Agregado — Corolla Cross publicado (décimo modelo, primero de los pares con motorización doble desde Raize)
Nuevo documento en Sanity (slug `corolla-cross`, `corolla-cross-modelo`).
Primero de los 5 nameplates con motorización doble en construirse tras
Raize (par con Corolla Cross HEV, aún no construido). 4 versiones en el
carrusel: LE ($547,000) y XLE ($617,900) propias + SE HEV ($631,900) y
XSE HEV ($684,900) duplicadas del par HEV, mismo patrón que
Corolla/Corolla HEV. Motor 2.0L · 169 HP, CVT (sin manual). **Toyota
Safety Sense completo (4 componentes: PCS, LKA, LTA, AHB)** — comparado
contra los 4 modelos con TSS ya publicados antes de confirmarlo como
destacado (Corolla/Corolla HEV/Camry HEV tienen 6 componentes, Yaris
Sedán 4 distintos — Corolla Cross tiene AHB pero no LDA, DRCC queda
listado aparte en seguridad en vez de dentro del bloque TSS, a
diferencia de los demás). **9 bolsas de aire — el número más alto del
catálogo hasta ahora** (2 frontales, 4 laterales, 2 cortina, 1 rodillas;
el resto del catálogo va de 6 a 8), subido a la barra de 4 destacados en
vez de "Transmisión" — requirió un ícono nuevo (`seguridad`) en
`components/ui/HighlightIcon.tsx` y en la lista de opciones de
`sanity/schemaTypes/modeloType.ts` (no existía uno para este concepto).
6 colores sólidos (sin bi-tono en esta versión de gasolina — el bi-tono
es exclusivo de XSE HEV, documentado para cuando se construya el
documento HEV). **Primer modelo del catálogo con 18 ángulos por color**
en el visor 360° (número nuevo, antes solo se había visto 4/8/16/36).
Galería interior con solo 4 fotos (no 6) — confirmado por Raúl, no
pendiente. Intro revisada en 3 rondas con Raúl: de lista de ficha
técnica → enfoque 100% familiar (rechazado, ángulo mejor reservado para
Sienna) → enfoque general de día a día sin cerrarse a un perfil de
usuario. Subtítulo del Hero también reescrito (`Se adapta a tu ritmo`,
redacción propia) para no contrastar con la intro más general — antes
usaba el subtítulo real de toyota.mx ("Ideal para cualquier familia").
125 imágenes propias de Raúl, documento completo armado con
`create_documents`. **Publicado directo sin pausa de borrador**, a
pedido explícito de Raúl (ver entrada anterior sobre el criterio
actualizado de publicación).

## 2026-09-19 — Raúl (Claude Sonnet 5) (28)

### Cambiado — imagen de tarjeta reemplazada en Prius y Yaris Sedán HEV
Raúl subió `prius-tarjeta.webp` y `yaris-sedan-hev-tarjeta.webp` nuevas
(1200×675, mismo estándar). Subidas a Sanity y aplicadas con
`sanity exec` (patch directo, no `patch_documents` del MCP — su schema
no cargó correctamente en esta sesión). Verificado contra
`perspective: "published"`.

### Documentado — criterio actualizado de cuándo publicar directo en Sanity
El patch de arriba terminó publicando directo por un detalle del
script (`client.patch(id).commit()` sobre el `_id` publicado, sin pasar
por borrador) — se le avisó a Raúl de inmediato. Su respuesta aclaró
que el paso de "borrador + confirmación" nunca le daba nada revisable
en la práctica (no revisa Sanity Studio, y hoy tampoco podría — Draft
Mode de Next.js sigue sin implementarse): su revisión real siempre fue
la visual en local. **Regla nueva:** un cambio de contenido pedido
explícitamente se publica directo; contenido que la IA redacta por su
cuenta sigue revisándose primero en local antes de tocar Sanity.
Actualizado en `AGENTS.md` y en memoria de Claude
(`feedback_sanity_publish_confirmation.md`).

## 2026-09-19 — Raúl (Claude Sonnet 5) (27)

### Cambiado — degradado del Hero de modelo extendido a la derecha
`app/modelos/[slug]/page.tsx`: el degradado blanco que da legibilidad al
texto sobre la foto del Hero (solo desktop) ahora abarca más espacio
hacia la derecha (`20/32/44%` → `25/40/55%`). Probado primero en local,
confirmado por Raúl.

## 2026-09-19 — Raúl (Claude Sonnet 5) (26)

### Agregado — Raize publicado (noveno modelo, segundo de Suv's & Minivans)
Nuevo documento en Sanity (slug `raize`, `raize-modelo`). Modelo único
(sin par de motorización doble). 3 versiones (XLE MT $390,400, XLE CVT
$404,900, XLE CVT Bi-Tono $418,200). Motor Turbo 1.0L · 97 HP — único
turbo del catálogo hasta ahora. **Segundo modelo sin Toyota Safety
Sense** (después de Avanza); el "destacado" usa el área de carga
versátil (asientos abatibles + Tonneau Cover) en vez de TSS. **Primer
modelo del catálogo con colores bi-tono** (6 sólidos + 4 combinaciones
con techo negro, 10 en total) — requirió agregar el campo
`coloresExterior[].hexSecundario` al schema de Sanity
(`sanity/schemaTypes/modeloType.ts`), a la query
(`lib/sanity/queries.ts`), al tipo y al componente
`components/modelo/ExteriorColores.tsx` (el swatch se pinta partido en
diagonal cuando existe `hexSecundario`), confirmado con Raúl antes de
implementarlo. Primer modelo con conteo de ángulos del visor 360°
distinto **por color dentro del mismo modelo** (5 colores × 8 ángulos,
5 colores × 4 ángulos — así los tiene toyota.mx, confirmado con Raúl).
80 imágenes propias de Raúl subidas y documento completo creado de una
sola vez con `create_documents`. Publicado con confirmación explícita
y verificado contra `perspective: "published"`.

### Corregido — copy de Raize revisado en dos rondas antes de publicar
1) Intro y destacado iniciales mencionaban la variedad de colores como
argumento de venta ("10 colores para elegir") — Raúl lo rechazó: el
distribuidor no siempre tiene en existencia todos los colores que el
modelo ofrece en catálogo, así que no conviene destacarlo como venta.
Reescrito sin esa mención (intro, destacado y `seoDescripcion`) y sin
guion largo (regla de estilo ya acordada, se había colado en 3 campos
de este borrador). Documentado como convención nueva en `JSON
Modelos/README.md` y en memoria de Claude. 2) Intro reescrita una
segunda vez a pedido de Raúl: menos lista de equipo de ficha técnica,
más ángulo de uso real (ciudad entre semana / escapada de fin de
semana). Detalle completo en Obsidian `catalogo-de-modelos.md`.

## 2026-09-19 — Raúl (Claude Sonnet 5) (25)

### Agregado — Open Graph y URL canónica por página de modelo
`generateMetadata` en `app/modelos/[slug]/page.tsx` ahora incluye
`openGraph` (title, description, url, image) y `alternates.canonical`.
Reutiliza `imagenTarjeta` (1200×675, prácticamente el estándar OG de
1200×630) como `og:image` — no hizo falta pedirle una imagen nueva a
Raúl. Se aplica automáticamente a cada modelo conforme se publique,
sin tocar código de nuevo. Verificado en local (Corolla y Avanza).

## 2026-09-19 — Raúl (Claude Sonnet 5) (24)

### Agregado — datos estructurados Schema.org (AutoDealer + Car)
Preparado antes del lanzamiento, sin depender del dominio final ni de
quitar el bloqueo de `app/robots.ts`. Nuevo `lib/structured-data.ts`
arma dos bloques JSON-LD: `AutoDealer` (todo el sitio, alimentado desde
el documento "Configuración del sitio" en Sanity — hoy vacío, degrada
a solo `name`/`url` sin inventar datos) y `Car` (cada página de modelo,
con precio, moneda MXN, imagen, descripción y URL). Componente nuevo
`components/JsonLd.tsx` inyecta el `<script type="application/ld+json">`.
`lib/site.ts` centraliza `SITE_URL` (antes repetido como string suelto
en `app/layout.tsx`). Verificado en local (homepage y `/modelos/corolla`)
que ambos bloques se generan bien formados.

## 2026-09-17 — Raúl (Claude Sonnet 5) (23)

### Eliminado — 19 imágenes huérfanas depuradas de Sanity
Segunda ronda de depuración (la primera fue el 17 de septiembre, 15
imágenes). Script `sanity exec` compara todos los `sanity.imageAsset`
contra las referencias (`_ref`) usadas en cualquier documento `modelo`
(raw, incluye borradores) — encontró 19 sin referencia (1.16 MB), todas
rastreables a los reemplazos de imagen de esta sesión (hero viejo de
Camry HEV/Corolla HEV/Prius/Yaris Hatchback/Yaris Sedán/Yaris Sedán HEV,
destacado viejo de Corolla HEV/Yaris Sedán) más 2 sobrantes antiguos sin
relación (`corolla-hero-mobile@2x.webp`, `corolla2.webp`). Confirmado con
Raúl antes de borrar (acción irreversible). Scripts temporales borrados
después de usarlos, nunca versionados.

## 2026-09-17 — Raúl (Claude Sonnet 5) (22)

### Cambiado — mega-menú de escritorio: más espacio en categorías, tarjetas más chicas
Raúl notó que las categorías del panel izquierdo se veían apretadas y que
las tarjetas de modelo (imagen/nombre/precio) ocupaban demasiado espacio en
pantalla. Probado primero en local (`components/layout/ModelosMegaMenu.tsx`):
padding vertical de cada categoría de `py-3` a `py-5`, y grilla de tarjetas
de 3 a 4 columnas (`grid-cols-3`→`grid-cols-4`, `gap-5`→`gap-4`,
`sizes="200px"`→`"160px"`). Confirmado visualmente antes de subir.

## 2026-09-17 — Raúl (Claude Sonnet 5) (21)

### Cambiado — imagen de destacado reemplazada en Yaris Sedán y Corolla HEV
Raúl produjo fotos nuevas de la sección "Destacado" para ambos modelos
(`yaris-sedan-destacado.webp`, `corolla-hev-destacado.webp`). Subidas
directo a Sanity (sin prueba local previa, a petición explícita), guardadas
como borrador y publicadas con confirmación explícita ("si publica"),
verificadas contra `perspective: "published"`.

## 2026-09-17 — Raúl (Claude Sonnet 5) (20)

### Agregado — Avanza publicado (octavo modelo, primero de Suv's & Minivans)
Nuevo documento en Sanity (slug `avanza`, `avanza-modelo`). Datos desde
`Ficha_Tecnica_AVANZA_26_web.pdf` + toyota.mx en vivo, borrador revisado
primero en `/preview-borrador?json=avanza`. Modelo único, 2 versiones
(LE MT $367,300, XLE CVT $400,200) — el que menos versiones tiene del
catálogo. Sin Toyota Safety Sense (primer modelo del catálogo sin TSS);
el destacado usa el tema de versatilidad/espacio familiar en su lugar
("Todos viajan con comodidad", copy real de toyota.mx). 99 imágenes
propias de Raúl (hero, tarjeta, destacado, rendimiento, 2 versiones,
360° de 5 colores × 16 ángulos, galería 6+6), subidas con un script en
batch y el documento completo creado de una sola vez con
`create_documents` (en vez del patrón incremental de `patch_documents`
usado en modelos anteriores). Publicado con confirmación explícita de
Raúl y verificado contra `perspective: "published"`.

### Corregido — estructura de carpeta de imágenes del Avanza
La carpeta `Imagenes por Modelo/avanza/` se creó inicialmente solo con
la carpeta raíz, sin las subcarpetas `versiones/`, `360/<color>/` ni
`galeria/exterior|interior/` — corregido antes de que Raúl empezara a
producir fotos. Ya con fotos subidas, se detectaron y corrigieron 2
archivos de versiones (`avanza-le-mt.webp`, `avanza-xle-cvt.webp`) que
habían quedado en la raíz en vez de `versiones/`, y un typo en el
nombre del archivo de destacado (`avanza-detacado.webp` →
`avanza-destacado.webp`).

## 2026-09-17 — Raúl (Claude Sonnet 5) (19)

### Cambiado — imágenes hero-desktop y hero-mobile reemplazadas en los 7 modelos publicados
Raúl reemplazó las fotos hero (desktop y mobile) de Corolla, Corolla
HEV, Yaris Hatchback, Yaris Sedán, Yaris Sedán HEV, Prius y Camry
HEV en `Imagenes por Modelo/`. Antes de subirlas a Sanity se probó
el reemplazo en un entorno 100% local (código temporal en
`app/modelos/[slug]/page.tsx` apuntando a copias en `public/`,
revertido después, nunca commiteado) para que Raúl pudiera revisar
las 14 imágenes en su propio navegador sin tocar el CMS. Una vez
confirmado, se subieron como assets nuevos a Sanity y se
reemplazaron los campos `heroDesktop`/`heroMobile` de los 7
documentos (patch en borrador → confirmación explícita → publicado
y verificado contra `perspective: "published"`). De paso se detectó
y corrigió que la convención de nombre de archivo había quedado
inconsistente (`-hero-movil.webp` en vez de `-hero-mobile.webp` como
documenta `CLAUDE.md`) — ya corregida en las carpetas locales.

## 2026-09-17 — Raúl (Claude Sonnet 5) (18)

### Cambiado — botones del menú móvil más grandes y fáciles de tocar
Raúl reportó (con captura del menú móvil de toyota.mx como
referencia) que los botones de categoría dentro de "Modelos"
(Sedanes, SUV's, etc.) eran incómodos de tocar con el dedo —
confirmado en código: solo tenían `py-2.5` (~10px), un área de toque
de ~35-38px, por debajo del mínimo recomendado (~44px). Se evaluaron
2 alcances: (A) agrandar el padding y agregar divisores de ancho
completo sin tocar la arquitectura del menú, o (B) rediseñar el menú
móvil completo como overlay de pantalla completa (como toyota.mx).
Se eligió A por atacar el problema puntual reportado con mucho menos
riesgo — B toca `Navbar.tsx` completo (overlay, scroll-lock,
animaciones) sin resolver directamente el problema de tamaño de
botón. Aplicado a los 4 links de nivel superior (Modelos,
Promociones, Servicio, Contacto) y a las 5 categorías dentro de
Modelos (`py-4`, línea divisoria de ancho completo, `text-base` en
vez de `text-sm`) en `Navbar.tsx` y `ModelosMobileAccordion.tsx`.
Verificado visualmente en móvil (375px) antes de subir, con
confirmación explícita de Raúl.

## 2026-09-17 — Raúl (Claude Sonnet 5) (17)

### Cambiado — "Más espacio" → "Espacio" en la barra de destacados del Prius
Raúl cuestionó el ícono de distancia entre ejes (2,750mm) que se
había agregado al Prius en lugar de Rendimiento: contra el Corolla
HEV (2,700mm) la diferencia es mínima, así que "Más" sonaba a una
ventaja que en realidad no es tan contundente. Se exploraron varias
alternativas (Autonomía estimada calculada a partir de KM/L × tanque,
Altura, Diámetro de giro, y un campo nuevo de "detalle chico" en el
schema para achicar solo "entre ejes") — Raúl decidió no agregar
código nuevo por un ajuste de texto tan chico y simplemente quitar
"Más": el dato se queda como información neutra ("Espacio: 2,750mm
entre ejes"), igual que Motor o Pasajeros, sin pretender ser una
ventaja competitiva. Publicado con confirmación explícita.

## 2026-09-17 — Raúl (Claude Sonnet 5) (16)

### Corregido — CTA final decía "manejar" en vez de "estrenar"
El copy "¿Listo para estrenar tu [Modelo]?" ya se había acordado y
aplicado en `app/preview-borrador/page.tsx` durante una revisión de
borrador anterior, pero el cambio nunca se llevó a la plantilla real
(`app/modelos/[slug]/page.tsx`), que seguía diciendo "manejar" — se
quedó a medias entre las dos sesiones. Corregido en los 24 modelos
del catálogo (plantilla compartida). Detectado y reportado por Raúl.

## 2026-09-17 — Raúl (Claude Sonnet 5) (15)

### Corregido — 2 ajustes a la barra de destacados tras revisión de Raúl
(1) El ícono "Transmisión" (círculo con 8 rayos) parecía un sol, no
tenía relación visual con una transmisión — rediseñado como un
engrane real (círculo con dientes y centro hueco) en
`HighlightIcon.tsx`. (2) En el Yaris Sedán HEV, el valor de "Modos de
manejo" ("ECO/NORMAL/POWER/EV") se desbordaba de su columna en la
vista de 2 columnas de móvil, cortándose por la izquierda — acortado
a solo "4" (el detalle completo de los modos sigue visible en la
tarjeta de la versión S HEV, más abajo en la página). Publicado con
confirmación explícita y verificado en `perspective: "published"`.

## 2026-09-17 — Raúl (Claude Sonnet 5) (14)

### Cambiado — "Tracción" reemplazado en la barra de destacados de 5 modelos
Raúl notó que 5 de los 7 modelos publicados mostraban "Tracción:
Delantera FWD" en la barra de 4 íconos — un dato idéntico y sin
ningún valor distintivo, ya que todos los Sedanes & Hatchbacks del
catálogo son FWD (donde sí importará es al llegar a Suv's/Pickup's
con opciones 4x4/AWD). Reemplazado por un dato real y distinto por
modelo:
- Corolla → Capacidad de carga (470 KG, verificado en la sección
  "Corolla en números" de toyota.mx — no aparece en la ficha técnica
  PDF).
- Corolla HEV → Rendimiento (31.31 KM/L, el más alto de los 7
  modelos publicados).
- Yaris Hatchback y Yaris Sedán → Transmisión (CVT y MT) — ambos
  ofrecen versión de manual, a diferencia del Corolla (solo CVT).
- Yaris Sedán HEV → Modos de manejo (ECO/NORMAL/POWER/EV) — es lo
  primero que destaca toyota.mx de este modelo en sus
  "Características Generales". Se mantuvo su Destacado de sección
  (Toyota Safety Sense) sin cambios, para no repetir el mismo ángulo
  que se usó en Prius.
- Nuevo ícono "Modos de manejo" agregado a `HighlightIcon.tsx` y al
  schema de Sanity (`modeloType.ts`) — un volante de 3 rayos, a
  petición de Raúl (la primera propuesta fue un dial con marcas, se
  descartó por menos reconocible).
Los 5 documentos publicados con confirmación explícita y verificados
en `perspective: "published"`.

## 2026-09-17 — Raúl (Claude Sonnet 5) (13)

### Corregido — 2 bugs de contenido en el Prius
Raúl reportó ambos revisando el sitio en vivo: (1) la intro
(`descripcion`) no empezaba con la frase en negrita que sí tienen los
otros 6 modelos publicados — corregida con una frase de apertura en
el mismo estilo ("El rediseño más atrevido de la historia del
Prius."); (2) los círculos de "Colores disponibles" se veían todos en
blanco — causa: los 6 valores `hex` de `coloresExterior` se guardaron
sin el símbolo `#` (copiados directo del atributo `data-color1` del
DOM de toyota.mx, que no lo trae), a diferencia de los demás modelos
que sí lo tienen (`#FFFFFF`, no `FFFFFF`). Corregidos los 6.
`JSON Modelos/prius.json` sincronizado con ambos cambios. Publicado
con confirmación explícita y verificado en `perspective: "published"`.

## 2026-09-17 — Raúl (Claude Sonnet 5) (12)

### Cambiado — "MXN" reemplazado por "M.N." en todo el sitio
Raúl notó que toyota.mx usa "M.N." (moneda nacional) en vez del código
de divisa "MXN" para mostrar precios. Corregido en las 6 ubicaciones
donde el precio se renderiza: hero de la página de modelo, "modelos
similares", catálogo (`ModeloCard.tsx`), mega-menú y acordeón móvil de
navegación, carrusel de versiones (`VersionesCarousel.tsx`), y el
borrador local de revisión (`app/preview-borrador/`, no versionado).
También actualizadas las etiquetas internas del Studio de Sanity
(`title: 'Precio desde (MXN)'` → `'(M.N.)'` en `modeloType.ts`) para
que concuerden aunque no sean visibles al público, a petición
explícita de Raúl.

## 2026-09-17 — Raúl (Claude Sonnet 5) (11)

### Añadido — Prius publicado en Sanity (séptimo modelo del catálogo)
Modelo único, 100% HEV, sin par de motorización doble. Año 2027 (ficha
"MY 27"). 2 versiones: Base HEV ($525,500) y Premium HEV ($599,500),
138 HP total. 6 colores — la ficha técnica solo lista 5, pero
toyota.mx en vivo trae un sexto ("Mostaza") con visor 360° completo;
sus 16 imágenes llegaron con fondo transparente (fuente PNG, mismo
caso que Yaris Sedán HEV) y se compusieron sobre blanco antes de
subir. Destacado final: "Modos de manejo" (ECO/NORMAL/PWR/EV) — se
descartó "Hybrid Synergy Drive" al confirmar contra las fichas de
Corolla HEV/Camry HEV/Yaris Sedán HEV que es el nombre genérico de
Toyota para cualquier híbrido, no algo exclusivo del Prius. También se
descartó "Rendimiento" (31.12 KM/L) de la barra de destacados por el
mismo motivo de criterio (Corolla HEV ya tiene 31.31 KM/L, casi
empatado) — reemplazado por "Más espacio" (2,750mm entre ejes).
Sensores de estacionamiento con AEB y BSM agregados a Seguridad,
marcados como exclusivos de Premium. 115 imágenes propias de Raúl,
documento armado vía `sanity exec`. Publicado con confirmación
explícita y verificado en `perspective: "published"`.

## 2026-09-17 — Raúl (Claude Sonnet 5) (10)

### Cambiado — descripcionCorta del Corolla HEV alargada
Raúl notó en el catálogo que era la única tarjeta de las 6 publicadas
que quedaba en una sola línea (45 caracteres vs. 54-75 de las demás),
desalineando el precio respecto al resto del grid. Reescrita
manteniendo el mismo mensaje ("Un Corolla que además de moverte, te
ahorra") con más contexto — de 45 a 67 caracteres, dentro del rango de
las otras tarjetas. Publicada con confirmación explícita.

## 2026-09-17 — Raúl (Claude Sonnet 5) (9)

### Cambiado — heroDesktop del Yaris Sedán HEV reemplazada
Mismo motivo que la imagenTarjeta de esta sesión — nuevo encuadre
producido por Raúl mientras trabajaba las imágenes del Prius. Se
verificó por hash SHA-1 que el primer archivo entregado era idéntico
al ya publicado (sin cambio real) antes de que Raúl reemplazara el
archivo correcto; subida como nuevo asset a Sanity y publicada con
confirmación explícita.

## 2026-09-17 — Raúl (Claude Sonnet 5) (8)

### Cambiado — imagenTarjeta del Yaris Sedán HEV reemplazada
Raúl produjo un nuevo encuadre de `yaris-sedan-hev-tarjeta.webp` mientras
trabajaba las imágenes del Prius. Subida como nuevo asset a Sanity
(confirmado por hash SHA-1 que era un archivo distinto al publicado) y
publicada con confirmación explícita.

## 2026-09-17 — Raúl (Claude Sonnet 5) (7)

### Cambiado — imagenTarjeta del Yaris Hatchback reexportada
Tras comparar en el borrador local del mega-menú, se reexportó
`yaris-hatchback-tarjeta.webp` con más aire alrededor del auto (el
encuadre anterior lo mostraba muy grande/ajustado al cuadro). Subida
como nuevo asset a Sanity y publicada. Se probó el mismo ajuste en
`corolla-tarjeta.webp`, pero se descartó — el archivo se quedó igual al
publicado, sin cambios.

## 2026-09-17 — Raúl (Claude Sonnet 5) (6)

### Añadido — mega-menú de Modelos (escritorio) + acordeón (móvil)
Reemplaza el link simple "Modelos" del navbar por el patrón de
toyota.mx: en escritorio, un panel al hacer hover con las 5 categorías
a la izquierda y tarjetas (imagen, nombre, precio) de la categoría
activa a la derecha (`components/layout/ModelosMegaMenu.tsx`); en
móvil, un acordeón anidado Modelos → categoría → tarjetas en scroll
horizontal dentro del menú hamburguesa
(`components/layout/ModelosMobileAccordion.tsx`), reemplazando el link
simple anterior. Ambos leen los modelos en vivo vía `getModelos()`
desde el layout raíz (`app/layout.tsx`, ahora async) — crecen solos
conforme se publiquen los 18 modelos restantes. Categorías compartidas
extraídas a `lib/categorias.ts` (antes duplicadas en
`app/modelos/page.tsx`). Categorías sin modelos muestran "Próximamente
en esta categoría" en vez de verse vacías.

Se decidió **conservar** `/modelos` como página de respaldo (enlace al
final del acordeón) aunque toyota.mx no tenga una — nos sirve de SEO y
red de seguridad mientras el catálogo esté incompleto; se puede
reconsiderar más adelante.

Tamaños de texto ajustados tras varias rondas de revisión con Raúl:
categorías y nombre de modelo a 15px/semibold, precio ("Desde $X MXN")
a 14px/normal — antes 12px con gris muy claro, poco legible.

Probado primero en local (mega-menú, acordeón, encuadre de imágenes de
tarjeta) antes de subir — ver historial de la sesión para el detalle de
las iteraciones de espaciado, aspect-ratio y tipografía.

## 2026-09-17 — Raúl (Claude Sonnet 5) (5)

### Corte de auditoría — sincronización y depuración
A petición explícita de Raúl, corte completo antes de seguir con más
modelos: (1) diff campo por campo de los 6 modelos publicados contra
`JSON Modelos/` — se encontró y corrigió 1 desfase real (`corolla-hev.json`
le faltaban las características de las 4 versiones de gasolina
compartidas); (2) verificado en el sitio en vivo (no solo Sanity) que el
reordenamiento de secciones y el rename "Diseño" ya están desplegados;
(3) `CLAUDE.md` del proyecto (+ espejo en Obsidian) corregido: el campo es
`imagenTarjeta` no `imagenPrincipal`, y el número de ángulos del 360° no
siempre es 16; (4) **15 imágenes huérfanas borradas de Sanity (3.35 MB)** —
12 JPEG de 2048px de la galería del Corolla (previas a la conversión a
WebP 1400px), la imagen de prueba `Tiktok.jpg`, la tarjeta equivocada del
Yaris Sedán HEV, y un sobrante de antes del rename de campo — las 4
categorías ya estaban documentadas como correcciones previas, no eran un
misterio. Confirmado con el usuario antes de borrar (acción irreversible).

## 2026-09-17 — Raúl (Claude Sonnet 5) (4)

### Añadido — Yaris Hatchback publicado en Sanity
Sexto modelo del catálogo (slug `yaris-hatchback`, documento `yaris-hatchback-modelo`).
No tiene par HEV — 3 versiones: Base CVT ($326,500), S MT ($357,000), S CVT
($383,300). Motor 1.5L · 106 HP (verificado en su propia ficha técnica, distinto
a los 105 HP del Yaris Sedán). 6 colores (Blanco, Plata, Gris, Escarlata,
Cemento, Negro) — "Cemento" es nombre de color nuevo en el catálogo. Visor
360° con **8 ángulos por color** (no 16), primer modelo del catálogo con este
rango más chico, extensión `.jpeg`. Destacado = "Comodidad" en vez de Toyota
Safety Sense (decisión explícita para variar respecto a los últimos modelos).
68 imágenes subidas sin hallazgos en la revisión previa (nombres, resoluciones
y hashes MD5 correctos de punta a punta).

## 2026-09-17 — Raúl (Claude Sonnet 5) (3)

### Sincronizado — `JSON Modelos/` contra lo realmente publicado en Sanity
Se estableció que la intro (`descripcion`) debe medir 300-350 caracteres. Al
verificar contra el Yaris Sedán HEV se encontró que el archivo local tenía
128 caracteres cuando lo publicado real eran 336 — auditando los otros 4
modelos publicados se confirmó que **los 5 tenían la intro desactualizada**
localmente, y que `corolla.json` además tenía las características de las
versiones LE HEV/XLE HEV completamente distintas a lo publicado (specs, no
solo texto). Los 5 archivos se corrigieron y verificaron campo por campo
contra `query_documents` con `perspective: "published"`. **Lección: los JSON
locales pueden desincronizarse de Sanity tras publicarse — no son fuente de
verdad confiable por sí solos.**

## 2026-09-17 — Raúl (Claude Sonnet 5) (2)

### Corregido — contador de versiones con menos de 4 tarjetas
`components/modelo/VersionesCarousel.tsx`: el texto bajo el carrusel ("1–4 de
N versiones") sumaba siempre 4 al índice sin acotarlo al total real —
detectado al armar Yaris Hatchback, primer modelo del catálogo con solo 3
versiones ("1–4 de 3 versiones", debería decir "1–3"). Se limita el extremo
superior del rango con `Math.min(d + CARDS_VISIBLE, TOTAL_CARDS)`. Verificado
que no cambia el comportamiento en modelos con 4+ versiones (Yaris Sedán
sigue mostrando "1–4 de 6 versiones").

## 2026-09-17 — Raúl (Claude Sonnet 5)

### Cambiado — nuevo orden de secciones en la página de modelo + "Exterior" → "Diseño"
`app/modelos/[slug]/page.tsx`: probado primero en `app/preview-borrador/` (borrador
local, nunca subido a git) y aprobado por Raúl antes de aplicarlo a la plantilla real
que usan los 24 modelos. Orden nuevo: Hero, Intro, Highlights, **Diseño** (antes
"Exterior"), Galería, CTA intermedio, Destacado, Seguridad, Rendimiento, Versiones,
CTA final, Modelos similares — inspirado en cómo toyota.mx presenta primero diseño/
tecnología/seguridad y deja las tarjetas de versión (con su propio Cotízalo/Manéjalo)
para el final, ya que el usuario conoce el producto. La sección "Exterior" se
renombra a "Diseño" porque el sitio no tiene una sección "Interior" aparte que la
justifique como contraparte.

Esto implicó renombrar el campo de Sanity `exteriorTitulo`/`exteriorTexto` a
`disenoTitulo`/`disenoTexto` (`sanity/schemaTypes/modeloType.ts`,
`lib/sanity/queries.ts`) — **no** se tocaron `coloresExterior` ni
`galeriaExteriorDetalle`, que son conceptos distintos (colores del 360° y fotos de
exterior vs interior en Galería), no el título de esta sección. Los 5 modelos ya
publicados (Corolla, Corolla HEV, Camry HEV, Yaris Sedán, Yaris Sedán HEV) se
migraron con `patch_documents` (borrador) y se publicaron con confirmación explícita
("Sí, publícalo y súbelo") **antes** de subir el código, para no dejar la sección
vacía en producción durante la transición. Los 5 JSON de borrador en
`JSON Modelos/` y `app/preview-borrador/page.tsx` se actualizaron igual, para no
quedar desincronizados.

## 2026-09-16 — Raúl (Claude Sonnet 5) (9)

### Cambiado — tarjeta de versión más compacta en mobile
`components/modelo/VersionesCarousel.tsx`: con los botones Cotízalo/Manéjalo
agregados, la tarjeta de versión creció demasiado en mobile — mucho scroll
para comparar versiones dentro del carrusel horizontal. Se descartó poner
los botones lado a lado (le resta prioridad visual a "Cotízalo" y reduce
el tamaño de toque, ambos malos en mobile) y en su lugar se apretó el
espaciado en dos puntos sin tocar tamaño de texto ni botones: el header
de nombre/precio (`pt-[22px]/pb-[18px]` → `pt-4/pb-[14px]`) y la lista de
características (contenedor `py-5` → `py-3`, cada ítem `py-2` → `py-1.5`).
Recorta ~50px de alto por tarjeta con 6 características.

## 2026-09-16 — Raúl (Claude Sonnet 5) (8)

### Cambiado — disclaimer de precios bajo el carrusel de versiones
`app/modelos/[slug]/page.tsx`: se quitó la línea "Las imágenes mostradas
son únicamente ilustrativas" (ya no aplica, las fotos son reales) y se
ajustó el tono ("Consulte" → "Consulta", "Asesor Toyota" → "asesor
Toyota"). Texto fijo en la plantilla compartida, no es campo de Sanity —
aplica a los 24 modelos de un jalón.

## 2026-09-16 — Raúl (Claude Sonnet 5) (7)

### Añadido — Yaris Sedán HEV publicado en Sanity
Cuarto modelo del catálogo completado de punta a punta (slug `yaris-sedan-hev`,
documento `ca984df4-2f37-46eb-8784-cd83b8fc7621`). Par HEV del Yaris Sedán —
carrusel `versiones` con las mismas 6 tarjetas, reutilizando por referencia las
imágenes ya subidas para el documento `yaris-sedan` (no se volvieron a exportar
ni subir). Colores del 360° (Blanco, Rojo, Plata, Escarlata, Gris, Negro — sin
Blanco Perlado) leídos de los atributos `data-color1` del DOM de toyota.mx, no
aproximados. Primer modelo del catálogo con **36 ángulos por color** en el
visor 360° (216 imágenes) en vez de los 16 habituales — detectado en vivo
contra el sitio, no asumido por ser el mismo rango que otros modelos. Las
imágenes fuente de este 360° vienen en PNG con transparencia y proporción real
~1.415 (no 3:2 exacta como en los modelos anteriores) — se compusieron sobre
fondo blanco y se ajustaron a 1200×800 sin recorte para no deformar el auto,
en vez de estirarlas directo. Este modelo **no tiene galería de interior**
(decisión del proyecto) — ver el cambio de `Galeria.tsx` abajo. 226 imágenes
subidas vía `sanity exec` + `client.assets.upload()` (mismo mecanismo que
Corolla HEV, Camry HEV y Yaris Sedán). Publicado con confirmación explícita
("Súbelo a Sanity y publica").

### Añadido — `Galeria.tsx` oculta la pestaña "Interior" si no hay imágenes
Antes, un modelo sin `galeriaInteriorDetalle` (como el nuevo Yaris Sedán HEV)
mostraba igual el botón "Interior" — al hacer clic, el visitante veía un grid
completamente vacío sin aviso. Ahora la barra de pestañas (`Exterior`/`Interior`)
solo se renderiza si `interior.length > 0`; si no hay imágenes, se muestra
directo el grid de Exterior sin selector, ya que es la única opción. No afecta
a los modelos que sí tienen ambas galerías. Commiteado y subido a `main`
(rama `galeria-oculta-boton-interior`, fusionada directo) — dispara deploy en
Vercel.

### Corregido — imagen de tarjeta del Yaris Sedán HEV
Raúl subió por error la imagen de tarjeta del Yaris Sedán (gasolina) en vez
de la del HEV — detectado comparando el hash SHA-1 del archivo local contra
el ID del asset ya publicado en Sanity (coincidían exactamente, señal de que
no había cambio real que aplicar). Corregido con el archivo correcto
(`yaris-sedan-hev-tarjeta.webp`, 1200×675) y publicado con confirmación
explícita.

## 2026-09-16 — Raúl (Claude Sonnet 5) (6)

### Corregido — aspect-ratio de Destacado, Rendimiento y Galería
Raúl reportó que la imagen de "Destacado" del Yaris Sedán se veía
recortada de los lados comparándola con el archivo original. La imagen
exportada estaba bien (1200×800, 3:2, tal como pide `guia-imagenes-por-modelo.md`)
— el bug estaba en el contenedor de `app/modelos/[slug]/page.tsx`, fijado
a `aspect-[4/3]` en vez de `aspect-[3/2]`; con `object-cover` eso recortaba
los lados de la imagen más ancha para forzarla en una caja más angosta.
Auditando el resto de la plantilla se encontró el mismo error en 3
lugares más: "Rendimiento" (`page.tsx`, mismo bug pero con `object-contain`,
así que dejaba espacio en blanco en vez de recortar) y la Galería —grid de
miniaturas y lightbox— en `components/modelo/Galeria.tsx` (una recortaba,
la otra dejaba espacio en blanco). Los 4 se corrigieron a `aspect-[3/2]`,
que es la proporción real de esas imágenes en toda la guía. Hero,
Versiones, Visor 360° y Tarjeta ya estaban correctos, se revisaron y se
descartaron como afectados. Al ser la plantilla compartida, aplica de
inmediato a los 4 modelos ya publicados (Corolla, Corolla HEV, Camry HEV,
Yaris Sedán).

### Corregido — copy del Yaris Sedán sin lenguaje de "renovación"
Raúl señaló que el rediseño de este Yaris Sedán tiene varios años y ya no
es un factor a destacar — los textos originales (copiados de toyota.mx)
insistían en "renovado"/"renovación"/"redescubre" en `heroSubtitulo`,
`descripcion`, `descripcionCorta`, `exteriorTitulo` y `seoDescripcion`.
Reemplazados con líneas propias de Toyota sin enfoque de novedad ("El
sedán perfecto para tu día a día", "Más que un Sedán es un Toyota Yaris",
"Se adapta a tu vida"). Publicado con confirmación explícita.

## 2026-09-16 — Raúl (Claude Sonnet 5) (4)

### Añadido — Yaris Sedán publicado en Sanity
Tercer modelo del catálogo completado de punta a punta (slug `yaris-sedan`,
documento `48ea9a87-6a82-4860-ad55-265d893fa710`). Uno de los 5 nameplates
con motorización doble (par con Yaris Sedán HEV, aún no construido) — el
carrusel `versiones` ya trae 6 tarjetas (5 de gasolina + 1 "HEV" a
$450,000, siguiendo el patrón de Corolla/Corolla HEV). Primer modelo del
catálogo con 2 filas de rendimiento (CVT 18.54 / MT 20.10 KM/L, porque
ofrece ambas transmisiones). Revisión previa de las 135 imágenes de Raúl
encontró y corrigió un nombre sin guión (`yaris-sedan-shi-cvt.webp` →
`yaris-sedan-s-hi-cvt.webp`) y confirmó dos cosas que parecían errores pero
no lo eran: la foto de "Base CVT" y "S MT" es el mismo archivo a propósito
(toyota.mx también las muestra idénticas), y los colores Blanco/Blanco
Perlado del 360° comparten algunos ángulos por el mismo motivo. Colores
(7: Blanco, Rojo, Plata, Escarlata, Gris, Negro, Blanco Perlado) leídos
directo de los atributos `data-color1` del DOM del configurador de
toyota.mx, no aproximados a ojo. `destacadoTexto` (Toyota Safety Sense)
solo tiene 4 componentes en vez de los 6 habituales — la ficha técnica de
este modelo no incluye AHB ni DRCC, no se inventaron por consistencia.
Publicado con confirmación explícita de Raúl.

### Cambiado — subtítulo del Hero de modelo más grande
`app/modelos/[slug]/page.tsx`: el párrafo bajo el nombre del modelo (ej.
"Imponente por fuera y por dentro.") pasó de `clamp(16px,1.6vw,18px)` a
`clamp(18px,1.8vw,20px)` — se veía chico junto al `h1`. Al ser la plantilla
compartida por los 24 modelos, aplica a todos de un jalón.

## 2026-09-16 — Raúl (Claude Sonnet 5) (2)

### Añadido — Camry HEV publicado en Sanity
Segundo modelo del catálogo completado de punta a punta (slug `camry-hev`,
documento `f2e94d37-fe57-4ebe-89bd-4dc850c237cd`). Revisión previa de las
101 imágenes locales producidas por Raúl: 2 nombres de archivo corregidos
para llevar el prefijo completo del slug (`camry-destacado.webp` →
`camry-hev-destacado.webp`, y las 4 imágenes de `versiones/` que tenían
"hev" al final en vez de al inicio). Confirmado que Blanco y Blanco Perlado
comparten intencionalmente las mismas fotos del visor 360° (13/16 ángulos
idénticos byte a byte) — replica lo que hace toyota.mx, no es un error.
Subida de assets vía `npx @sanity/cli assets upload` (101 imágenes: hero
desktop/móvil, tarjeta, destacado, rendimiento, 4 versiones, 5 colores ×
16 ángulos del 360°, galería exterior/interior de 6+6) y creación del
documento vía `create_documents`. Corregido en el momento: el primer
`create_documents` se envió sin el campo `slug` (requerido por el schema)
por descuido — se resolvió con un `patch_documents` inmediato antes de
publicar. Publicado con confirmación explícita de Raúl. Pendiente: deploy
en Vercel (este mismo commit) para que la página exista en el sitio en
vivo — ver `AGENTS.md`.

### Añadido — `destacadoTexto` admite viñetas (Portable Text)
Antes era texto plano (`type: 'text'`), solo aceptaba un párrafo corrido —
ahora es `array` de `block` (igual que `descripcion`), admite listas con
viñetas además de párrafos y negritas. `app/modelos/[slug]/page.tsx`
actualizado para renderizar con `<PortableText>` en vez de `<p>` simple.
Corolla y Corolla HEV migrados con contenido real: los 6 componentes de
Toyota Safety Sense según su ficha técnica (Sistema de Pre-Colisión,
Asistencia de Mantenimiento de Carril, Asistencia de Trazado de Carril,
Alerta de Cambio de Carril, Sistema de Luces Altas Automáticas, Control
Crucero Adaptativo Dinámico) en vez de un párrafo genérico. Publicado antes
de subir el código, para no dejar la sección en blanco en producción (el
componente de Portable Text no sabe interpretar el string viejo).

### Añadido — borrador de Camry HEV (`JSON Modelos/camry-hev.json`)
Reconstruido desde cero (reemplaza al `camry.json` viejo, formato
pre-Sanity, borrado) — datos y textos verificados contra la ficha técnica +
toyota.mx en vivo. Modelo único, sin par CVT/gasolina. Pendiente de
aprobación final y carga a Sanity.

### Cambiado — `/preview-borrador` generalizado
Antes leía siempre `corolla-hev.json` a mano. Ahora acepta
`?json=<archivo>` como parámetro, y el marcador de posición de colores se
filtra dinámicamente por los nombres de color del borrador en vez de una
exclusión fija ("no Negro") — reutilizable para cualquiera de los 24
modelos sin tocar el archivo.

## 2026-09-15 — Raúl (Claude Sonnet 5) (12)

### Cambiado — visor 360° más grande
El ancho máximo del visor (`components/modelo/ExteriorColores.tsx`) estaba
limitado a 540px dentro de un contenedor mucho más ancho — se veía chico
con demasiado espacio en blanco alrededor, notorio al compararlo con
toyota.mx. Subido a 800px (se probó primero en 880px, resultaba muy pegado
a las flechas de navegación). El archivo fuente sigue siendo 1200×800px sin
cambios — solo se ajustó el límite de despliegue, no la resolución. Nota
actualizada en `guia-imagenes-por-modelo.md` (Obsidian).

## 2026-09-15 — Raúl (Claude Sonnet 5) (11)

### Cambiado — consistencia de botones y otras inconsistencias visuales menores
Auditoría completa de la plantilla de modelo buscando más deriva visual
(mismo tema que las correcciones anteriores del día):
- **Botones:** "Ver versiones y precios" (Hero) de 13px a `text-sm` (14px),
  igual que "Cotízalo"/"Manéjalo". Los dos "Solicitar Cotización" (CTA
  intermedio y final) tenían 15px y 16px entre sí — unificados a
  `text-base` (16px), tamaño mayor a propósito por ser CTA de sección
  completa, no de tarjeta. Documentado en `SISTEMA-DE-DISENO.md` §5.
- **Títulos de sección:** "Destacado" y "Rendimiento" usaban su propio
  `clamp()` (28-3.5-42 y 26-3.5-42) en vez del estándar `clamp(28px,4vw,44px)`
  que ya usan Versiones/Exterior/Seguridad/Galería — unificados.
- **Grises de borde:** `#E0E0E0`, `#E8E8E8` y `#F0F0F0` (tres grises casi
  idénticos para líneas finas/bordes) consolidados en un solo valor
  (`#E8E8E8`).
- **CTA final:** tenía `py-24 max-desktop:py-16` (más grande en escritorio,
  más chico en mobile que cualquier otra sección) — igualado al estándar
  `py-20 max-desktop:py-[52px]` del resto de las secciones.

## 2026-09-15 — Raúl (Claude Sonnet 5) (10)

### Cambiado — regla de estilo: sin guión largo (—) en ningún texto del sitio
Encontrado en `descripcionCorta`, `destacadoTexto`, `rendimientoTexto` y
`seoTitulo` de Corolla y Corolla HEV, y en el `title` de respaldo de
`generateMetadata`. Reemplazado por punto, dos puntos, coma o pipe (`|`,
en títulos SEO) según el caso. Regla documentada en `SISTEMA-DE-DISENO.md`
§6 (nueva sección de redacción/copy).

### Corregido — `descripcionCorta` se cortaba a media palabra en las tarjetas
El campo permitía hasta 160 caracteres en el schema, pero la tarjeta lo
recorta visualmente a 2 líneas (`line-clamp-2`) — un texto más largo
terminaba en "..." sin avisar. Bajado el límite del schema a 85 caracteres
(con nota explicando por qué) y reescritos los textos de Corolla y Corolla
HEV para que quepan completos. De paso, el de Corolla HEV ya no cita el
dato de rendimiento (31.31 km/l) — queda para el cuerpo de su propia
página, la tarjeta ahora es más comercial ("Un Corolla que además de
moverte, te ahorra.").

### Cambiado — tarjetas del catálogo (`ModeloCard.tsx`)
- Nombre del modelo: de `text-lg` (18px) fijo a `clamp(20px,2.5vw,26px)` —
  igual tamaño fluido que ya usa el nombre en "Modelos similares".
- Descripción corta y label "Desde": usaban grises por defecto de Tailwind
  (`gray-500`/`gray-400`), que no se usan en ningún otro lado del sitio —
  cambiados a `#555`/`#888`, la escala de grises ya establecida.

## 2026-09-15 — Raúl (Claude Sonnet 5) (9)

### Añadido — filtro "Híbridos Eléctricos (HEV y PHEV)" funcional en `/modelos`
Nuevo campo booleano `esHibridoElectrico` en el schema `modelo` — no reemplaza
a `categoria` (que sigue siendo siempre la categoría física real), es un
filtro adicional. Corolla HEV marcado con `true` y publicado. Se quitó
"Híbridos Eléctricos (HEV y PHEV)" de la lista de valores de `categoria`
(nunca debió usarse ahí, y ningún documento lo tenía). Filtro de
`app/modelos/page.tsx` actualizado para usar el campo nuevo en vez de
comparar contra `categoria`.

### Cambiado — recorte de imagen en tarjetas de "Modelos similares"
Usaba una caja fija de 180px con `object-contain` (dejaba espacio en blanco
arriba/abajo de la imagen) — cambiado a `aspect-[16/9]` + `object-cover`,
igual que `ModeloCard.tsx` en el catálogo `/modelos`. Mismo recurso
`imagenTarjeta` de siempre, sin necesidad de imágenes nuevas.

### Cambiado — consistencia de tamaño/color en textos de sección
Los textos breves de Versiones, Exterior, Galería y Rendimiento tenían 3
estilos distintos entre sí (y con el texto de Introducción). Unificados
todos a `clamp(16px,1.2vw,18px)` / `#1a1a1a` — el mismo estilo que ya usaban
Introducción y Destacado. El texto de Seguridad (fondo oscuro) solo cambió
de tamaño, se queda en blanco por legibilidad.

### Cambiado — "Toyota" quitado del nombre en tarjetas del catálogo
`ModeloCard.tsx` mostraba "Toyota Corolla" — ahora solo "Corolla".

### Cambiado — `descripcionCorta` pulida en Corolla y Corolla HEV
Los textos originales estaban en minúsculas y con tono de borrador. Nuevos
textos propuestos y aprobados, publicados en Sanity y en `JSON Modelos/`.

## 2026-09-15 — Raúl (Claude Sonnet 5) (8)

### Cambiado — textos del recuadro de rendimiento más grandes
En `app/modelos/[slug]/page.tsx` (plantilla genérica, aplica a todos los
modelos): "Transmisión" y "Rendimiento de Combustible" de `text-sm` (14px) a
`text-base` (16px); la etiqueta de transmisión de cada fila (ej. "HEV") de
14px a 32px, para quedar proporcional en tamaño al valor numérico junto a
ella (ej. "31.31").

## 2026-09-15 — Raúl (Claude Sonnet 5) (7)

### Corregido — carrusel duplicado desincronizado entre Corolla y Corolla HEV
Las tarjetas "LE HEV" y "XLE HEV" del documento "Corolla" todavía tenían la
lista de características simple/genérica (escrita antes de la revisión a
fondo contra la ficha técnica), mientras que el documento nuevo "Corolla HEV"
ya usaba la lista detallada y verificada. Sincronizadas ambas al mismo
contenido (el detallado) para que el carrusel compartido sea idéntico en las
dos páginas, como debe ser. Publicado con confirmación explícita.

## 2026-09-15 — Raúl (Claude Sonnet 5) (6)

### Añadido — documento "Corolla HEV" creado y publicado en Sanity
Nuevo documento del modelo (slug `corolla-hev`), separado del "Corolla" (CVT)
según el patrón de carrusel duplicado ya decidido. Cargadas y referenciadas
119 imágenes: hero desktop/mobile, tarjeta, destacado, rendimiento, las 6
fotos de versiones (carrusel compartido con el Corolla CVT), y el visor 360°
completo (16 ángulos × 6 colores = 96 imágenes) más galería exterior/interior
(6 + 6). Contenido armado desde `JSON Modelos/corolla-hev.json`, ya aprobado
en sesiones previas. Publicado con confirmación explícita.

**Nota de proceso:** publicar en Sanity no actualiza el HTML estático del
sitio — hace falta un deploy nuevo en Vercel (de ahí este mismo commit) para
que `/modelos/corolla-hev` exista en producción.

### Corregido — "Quemacocos" restaurado en XLE HEV
Se había quitado de las características de XLE HEV (documento "Corolla", ya
publicado) por no aparecer en la ficha técnica del HEV. Raúl confirmó contra
las fotos de interior de toyota.mx que sí lo trae de serie. Restaurado como
característica adicional (no se quitó "Espejo retrovisor electrocromático",
que sigue verificado contra la ficha) — corregido en Sanity, `corolla.json` y
`corolla-hev.json`.

### Cambiado — colores del visor 360° del Corolla HEV: Blanco Perlado → Negro
La ficha técnica del HEV lista Blanco Perlado (no Negro) entre sus 6 colores,
pero toyota.mx — la fuente real de las fotos del 360° — no tiene Blanco
Perlado disponible para este modelo y sí tiene Negro. Se usaron los 6 colores
reales de toyota.mx en vez de los de la ficha técnica.

### Corregido — guía de imágenes por modelo (Obsidian)
`guia-imagenes-por-modelo.md`: el peso de referencia del visor 360° decía
"3–6 KB por imagen" — incorrecto, verificado contra las imágenes reales del
Corolla (24,944–29,834 bytes). Corregido a 19–38 KB. También se aclaró que
el número de ángulos por color **no es fijo en 16** — varía por vehículo, el
visor (`components/modelo/ExteriorColores.tsx`) soporta cualquier cantidad.

## 2026-09-15 — Raúl (Claude Sonnet 5) (5)

### Añadido — catálogo completo de 24 modelos definido
Comparando toyota.mx y toyotaoaxaca.com.mx (mismo grupo que Cuautitlán) se
definió la lista completa de modelos, su categoría/precio, y se identificaron
**5 nameplates con motorización doble físicamente distinta** (diseño exterior
y/o colores diferentes entre versiones): Corolla, Corolla Cross, Yaris Sedán,
Tacoma, RAV4 — cada uno va en **dos documentos separados** (uno por
motorización), pero con el **carrusel de versiones duplicado** (mismas 6
tarjetas en ambas páginas, sin campo ni schema nuevo — solo se repiten los
datos). Detalle completo en Obsidian `catalogo-de-modelos.md`.

### Cambiado — campo `imagenPrincipal` renombrado a `imagenTarjeta`
No describía para qué se usa (miniatura de catálogo y "Modelos similares",
no algo de la propia página). Schema desplegado por CLI, dato migrado en el
documento Corolla, código actualizado en 4 archivos
(`lib/sanity/queries.ts`, `types/index.ts`, `components/ui/ModeloCard.tsx`,
`app/modelos/[slug]/page.tsx`).

### Cambiado — reorganización completa de `Imagenes por Modelo/`
Carpeta renombrada (antes `Imagenes Ejemplo Modelo/`) al dejar de ser un
solo ejemplo. Nueva convención, aplicada al Corolla y documentada en
`CLAUDE.md`: una subcarpeta por página de modelo (nombrada con su slug),
con siempre el slug como prefijo de cada archivo — incluso dentro de sus
propias subcarpetas (`versiones/`, `360/<color>/`, `galeria/exterior|interior/`)
— para poder identificar de qué modelo es un archivo aunque salga de su
carpeta. Las carpetas se crean conforme se trabaja cada modelo, no todas de
una vez.

### Corregido — precios y datos del Corolla desactualizados
- LE HEV $515,300 → **$524,400**, XLE HEV $567,300 → **$576,400** (precio
  real vigente en toyota.mx/toyotaoaxaca.com.mx).
- XLE CVT y XLE HEV ya no comparten la misma foto — cada una tiene su
  propia imagen subida a Sanity.
- Rendimiento: se corrigió que cada modelo muestra **una sola fila**, la
  suya (Corolla CVT = 19.14 KM/L, sin la fila HEV que tenía un dato viejo
  de 26.3) — confirmado con Raúl que así se ve en toyota.mx, a diferencia
  del carrusel de versiones que sí duplica ambas motorizaciones.
- XLE HEV: se quitó "Quemacocos" de sus características (no está en la
  ficha técnica del HEV) y se agregó "Espejo retrovisor electrocromático"
  en su lugar (sí confirmado en la ficha técnica).

### Añadido — hallazgo: publicar en Sanity no garantiza quedarse en borrador
Durante el trabajo de imágenes de hoy, dos `patch_documents` (borrador)
terminaron reflejándose parcialmente en producción sin que se llamara
`publish_documents` — causa no confirmada del todo. Se corrigió el estado
publicado y se adoptó una salvaguarda: verificar explícitamente con
`perspective: "published"` después de cada `patch_documents`, no asumir
que se quedó solo en borrador. Detalle en memoria interna.

### Añadido — borrador completo del Corolla HEV (`corolla-hev`)
Datos y specs extraídos de `Ficha_Tecnica_COROLLA_HEV_26_web.pdf` +
toyota.mx, con textos de sección redactados y aprobados por Raúl. Vive en
`JSON Modelos/corolla-hev.json` (fuera del repo) — pendiente de imágenes
propias (Raúl, Photoshop) antes de cargarlo a Sanity. Carpeta
`Imagenes por Modelo/corolla-hev/` ya creada, con las 6 fotos de versiones
listas (reutilizadas del carrusel duplicado) — faltan hero, tarjeta,
destacado, rendimiento, colores/360° y galería.

### Añadido — página de prueba visual reutilizable para revisar borradores
`app/preview-borrador/page.tsx` (temporal, nunca en git, se borra al
decidir) renderiza cualquier borrador de `JSON Modelos/` con el diseño
real de la página, usando fotos del Corolla como marcador de posición
("Foto temporal") donde el modelo en borrador aún no tiene las propias.
Pensado para repetirse con cada uno de los 24 modelos, no solo el Corolla
HEV — resuelve que revisar copy en JSON crudo era poco práctico.

## 2026-09-15 — Raúl (Claude Sonnet 5) (4)

### Cambiado — texto de la barra de highlights un poco más grande
Los labels "MOTOR", "PASAJEROS", "TRACCIÓN", "TECNOLOGÍA" en
`app/modelos/[slug]/page.tsx` pasaron de `text-[11px]` a `text-xs` (12px) —
ajuste leve pedido tras revisar la página del Corolla.

### Decidido — revalidación de Sanity aplazada a propósito
Mientras el sitio no tenga visitantes reales, no urge resolver que el
contenido publicado en Sanity tarde en reflejarse en Vercel (ver hallazgo
de hoy más abajo) — cada cierre de sesión ya dispara un deploy nuevo al
subir los cambios de documentación. Se movió el pendiente a la sección
"SEO" de `PROYECTO.md`, junto con sitemap/Schema.org/Open Graph, que
esperan por la misma razón (dominio final).

## 2026-09-15 — Raúl (Claude Sonnet 5) (3)

### Corregido — precios desactualizados de las versiones HEV del Corolla
LE HEV: $515,300 → **$524,400**. XLE HEV: $567,300 → **$576,400**. Precio
real vigente confirmado en toyota.mx y toyotaoaxaca.com.mx (mismo grupo).
Publicado en Sanity tras confirmación explícita.

### Hallazgo — publicar en Sanity NO actualiza el sitio en vivo al instante
Al publicar el cambio de arriba, el sitio en producción (Vercel) siguió
mostrando los precios viejos. Causa: `/modelos/[slug]` se pre-renderiza
como HTML estático en el build (confirmado con headers de producción:
`x-nextjs-prerender: 1`, `x-vercel-cache: HIT`, sin revalidación
configurada) — el contenido de Sanity solo se refleja en el siguiente
deploy. `AGENTS.md` decía lo contrario ("se ve al instante"); se corrigió
esa nota — era una suposición nunca antes puesta a prueba con una
publicación de solo-contenido (siempre coincidía con un push de código que
ya disparaba deploy). **Pendiente:** agregar revalidación automática
(ISR o webhook de Sanity → Vercel) para que publicar contenido puro
vuelva a reflejarse sin necesitar un push adicional — ver `PROYECTO.md`.

## 2026-09-15 — Raúl (Claude Sonnet 5) (2)

### Cambiado — página de modelo genérica: `/modelos/corolla` → `/modelos/[slug]`
Primer paso para replicar la página rica del Corolla a los demás modelos.
La plantilla completa (hero, intro, highlights, versiones, exterior/colores
360°, destacado, seguridad, galería, rendimiento, CTAs) se movió de
`app/modelos/corolla/page.tsx` (hardcodeada) a `app/modelos/[slug]/page.tsx`
(genérica, ya existía como plantilla simple de respaldo — se reemplazó por
completo). La consulta `getModeloBySlug` de `lib/sanity/queries.ts` ya traía
todos los campos necesarios sin cambios; solo hacía falta parametrizar la
página. `/modelos/corolla` sigue funcionando exactamente igual (ahora vía
`[slug]`, verificado con `next build`: se pre-renderiza como página estática
gracias a `generateStaticParams`).

- **Componentes renombrados:** `components/corolla/` → `components/modelo/`
  (`VersionesCarousel`, `ExteriorColores`, `Galeria`) — ya no eran
  específicos del Corolla, el nombre de carpeta era engañoso.
- **"Modelos similares" ahora es dinámico**, no una lista fija de 3 modelos
  hardcodeados en `lib/data/corolla.ts` (archivo eliminado, ya estaba
  obsoleto salvo por ese uso). Nueva función `getModelosSimilares(slug)` en
  `lib/sanity/queries.ts` trae hasta 3 modelos de Sanity distintos al
  actual; la sección se oculta sola si no hay otros modelos cargados
  todavía (como ahora, que solo existe el Corolla).
- Verificado: build de producción limpio, `/modelos/corolla` renderiza
  idéntico a antes, `/modelos/algo-inexistente` da 404 correctamente.

## 2026-09-15 — Raúl (Claude Sonnet 5)

### Añadido — botones "Cotízalo" / "Manéjalo" en la tarjeta de versión (Corolla)
Se agregaron los dos botones a `VersionCard` en
`components/corolla/VersionesCarousel.tsx` (aplica tanto a la vista desktop
como mobile, comparten el mismo componente): "Cotízalo" como botón primario
(relleno rojo) arriba, "Manéjalo" como botón secundario (contorno negro)
debajo — Propuesta A de las 3 variantes comparadas en una página de prueba
local (`app/preview-versiones/`, ya borrada, nunca subida a git).

**Ninguno de los dos botones tiene destino todavía** (`href="#"`) — las
páginas y formularios de Cotización y Prueba de Manejo por versión no están
definidos (ver Obsidian: `formularios-cotizacion-y-prueba-de-manejo.md`).
Se conecta el enlace real cuando se construyan esos formularios.

Se documentó el patrón primario/secundario como parte formal del sistema de
diseño — ver `SISTEMA-DE-DISENO.md` §5 (Botones), nuevo.

## 2026-09-11 — Beto (Claude Sonnet 5)

### Añadido — resumen cualitativo de material de "Seguros de Contado" (DTMAC)
DTMAC (comercializadora) compartió una presentación de 24 páginas comparando
coberturas entre tres aseguradoras (Qualitas, GNP, HDI), pensada para nueva
sección "Seguros" del sitio. Se revisó el PDF completo y se documentó en
`RESUMEN-SEGUROS-DTMAC.md` qué contenido sirve para una página pública (tipos
de paquete, coberturas en lenguaje simple, el diferenciador "Toyota Siempre
Contigo", promociones de meses sin intereses) y qué no (tablas de deducibles
por aseguradora, montos en UMAs, ejemplos de precios de modelos específicos,
reglas operativas de financiamiento/tipos de carga) — ese material es para
capacitación de asesores, no para publicarse tal cual. Incluye propuesta de
estructura de 5 bloques para la sección.

Nota de sincronización: al hacer `git push` se encontró que `origin/main` había
avanzado con la sesión de trabajo de Raúl del 21-22 de agosto (migración del
Corolla a Sanity, `SISTEMA-DE-DISENO.md`, robots.txt, UX mobile, reorganización
de `PROYECTO.md`/`RESUMEN-TECNICO.md`). Se hizo `git merge origin/main` sin
conflictos antes de subir — el nuevo documento no toca ningún archivo que Raúl
haya modificado.

## 2026-08-22 — Raúl (21)

### Cambiado — revisión de UX mobile: visor 360°, colores, versiones y CTAs
Sesión de revisión visual completa en mobile de la página de modelo,
aplicada primero solo en local y publicada tras confirmación. Cambios,
todos en `app/modelos/corolla/page.tsx`, `components/corolla/ExteriorColores.tsx`
y `components/corolla/VersionesCarousel.tsx` salvo donde se indique:

- **Visor 360° (mobile):** se quitaron los dos botones de flecha que
  flanqueaban el texto "Arrastra para girar" — eran confusos (parecía que
  había que arrastrar los botones) y redundantes, ya que el visor
  siempre funcionó arrastrando la imagen directamente. Ahora solo queda
  el texto, más visible, como "Desliza para girar".
- **Colores disponibles (mobile):** el degradado que insinuaba "hay más
  a la derecha" no comunicaba bien y quedó descartado antes (ver entrada
  anterior); se reemplazó por una barra de progreso tipo scrollbar
  (posición + ancho proporcional al contenido visible).
- **Scrollbar nativo oculto** (`app/globals.css`, clase `.no-scrollbar`):
  el navegador mostraba su propio scrollbar al deslizar, superpuesto a
  la barra de progreso propia — se ocultó en los carruseles de colores y
  de versiones (mobile) ya que ambos tienen su propio indicador.
- **Texto y botón de "ficha técnica" (sección Versiones):** el párrafo
  legal ("Precios y especificaciones...") no estaba centrado como el
  bloque de abajo — se centró. El texto "Para ver más detalles..." se
  acortó a "Para más detalles...". El botón pasó de "Descargar ficha
  técnica (PDF)" a "Descargar Ficha Técnica".
- **Botones "Solicitar Cotización" (CTA intermedio y CTA final,
  únicamente en la página del Corolla — no se tocaron las apariciones en
  `/contacto`, la plantilla genérica de modelo, ni el botón del
  formulario, que siguen pendientes de revisión):** se corrigió a
  "Solicitar Cotización" (mayúscula en Cotización) y se quitó el ancho
  forzado al 100% en mobile (`max-desktop:w-full`) — en pantallas
  angostas el botón llegaba casi de borde a borde y no se leía como
  botón. El CTA intermedio también se centró en mobile (antes quedaba
  alineado a la izquierda, inconsistente con el CTA final que sí estaba
  centrado).

## 2026-08-22 — Raúl (20)

### Quitado — degradado blanco en versiones mobile
Raúl notó que el degradado que insinuaba "hay más hacia la derecha" ya no
hacía falta con las flechas explícitas, y además se extendía hacia abajo
tapando levemente las flechas (estaba posicionado respecto al contenedor
completo, no solo la tira de tarjetas). Se quitó el degradado y el estado
`mobileAtEnd` que solo servía para eso.

## 2026-08-22 — Raúl (19)

### Cambiado — flechas de versiones simétricas (izquierda también roja)
Raúl notó que la flecha izquierda del carrusel de versiones nunca se ponía
roja al estar disponible (solo blanca con borde), a diferencia de la
derecha — inconsistencia heredada del diseño original de escritorio, que
se replicó igual en las flechas nuevas de mobile. Ahora ambas flechas
(escritorio y mobile) usan la misma lógica de 2 estados: rojo cuando hay
hacia dónde moverse, gris cuando no.

## 2026-08-22 — Raúl (18)

### Cambiado — flechas de navegación en el carrusel de versiones (mobile)
Raúl pidió reemplazar los puntos de paginación del carrusel de versiones
en mobile por una barra de progreso + flechas abajo a la derecha (ejemplo
de Toyota.mx), para que quede más claro que se puede navegar. Mismo
estilo (gris deshabilitado / rojo activo) que ya usan las flechas de
escritorio. Verificado el estado (barra al 16.7% al inicio, 100% al
final, flechas deshabilitándose en cada extremo); el desplazamiento
animado en sí no se pudo probar visualmente en la herramienta de
navegador de esta sesión (no ejecuta `scrollTo` con `behavior:'smooth'`
en este entorno), pero es una limitación de la herramienta de prueba, no
del código — confirmado forzando `behavior:'auto'` en el mismo elemento.

## 2026-08-22 — Raúl (17)

### Corregido — tarjetas de versión desalineadas en mobile
Raúl reportó que las tarjetas de versión no quedaban alineadas en mobile
(bordes terminando a distinta altura). Causa: cada tarjeta va dentro de un
contenedor que sí se estira parejo por el flex del carrusel (`align-items:
stretch` por default), pero la tarjeta interna (`VersionCard`) no tenía
`h-full` para llenar ese contenedor — se quedaba con su altura natural,
distinta según cuántas características tenga cada versión. Es el mismo
patrón que ya se había corregido en escritorio, pero al revés: ahí sobraba
`h-full` (rompía el stretch), en mobile faltaba. Se agregó `h-full`
condicional solo para la variante mobile de la tarjeta.

## 2026-08-22 — Raúl (16)

### Ajustado — tamaño y nitidez del visor 360°
Tras el cambio anterior (visor sin tope de ancho), Raúl reportó dos cosas:
el auto quedó demasiado pegado a los botones de flecha, y se ve borrosa en
escritorio. Se restauró un tope de ancho, ahora en `540px` (~15% más chico
que el ancho sin tope, ~14% en la práctica: 630px→540px) — deja espacio
otra vez entre el auto y los botones. Sobre el borroneo: se encontró que el
código pedía las imágenes redimensionadas a Sanity a 950px de ancho — con
el visor agrandado a 630px en pantallas retina/2x, hacían falta ~1260px
reales, muy por encima de lo que se pedía. Los archivos fuente del visor
360° están subidos a 1200×800px (spec documentada, no un error de carga),
así que se ajustó la petición a 1200px — el techo real de nitidez
disponible con los archivos actuales. Pedir más que eso (se probó 1400px)
no ayuda: Sanity solo interpola/estira la imagen, no agrega detalle real.
Documentado en la guía de imágenes en Obsidian.

## 2026-08-22 — Raúl (15)

### Cambiado — visor 360° más grande
El auto en el visor 360° (`ExteriorColores.tsx`) tenía un tope de
`max-width: 520px` aunque el contenedor disponible medía 710px en
desktop, dejando ~190px de espacio blanco sin usar a cada lado. Se quitó
el tope — ahora el auto usa todo el ancho disponible (710px menos el
padding existente), ~21% más grande, similar a la referencia de
Toyota.mx que compartió Raúl. Sin cambios en mobile (el tope nunca
aplicaba ahí, la pantalla ya es más angosta que 520px).

## 2026-08-22 — Raúl (14)

### Agregado — robots.txt de bloqueo temporal
Motivo: a diferencia de WP Local, el sitio vive en una URL pública
(`toyotacuautitlan.vercel.app`) mientras se desarrolla — nada impedía que
Google la indexara por accidente antes del lanzamiento real con el dominio
de la agencia. Se agregó `app/robots.ts` con `Disallow: /` para bloquear
toda indexación mientras tanto. **Pendiente crítico antes del lanzamiento:**
quitar ese bloqueo — ver `PROYECTO.md`, sección "Antes del lanzamiento".
Sitemap.xml, Schema.org y Open Graph se dejaron pendientes a propósito
hasta que el dominio final esté conectado (no tiene caso construirlos dos
veces).

## 2026-08-22 — Raúl (13)

### Corregido — auditoría de documentación (2da del día)
Segunda auditoría de "¿quedó algo desactualizado?" en el mismo día, tras los
cambios de la tarde (jerarquía de encabezados, secciones condicionales,
textos SEO, regla de publicación en Sanity). Se encontraron y corrigieron:
`PROYECTO.md` sin reflejar ninguno de esos cambios; `AGENTS.md` sin la regla
de confirmación antes de publicar en Sanity (acordada en esta sesión — sin
esto, solo yo la recordaba, no quedaba disponible para la sesión de Beto);
`SISTEMA-DE-DISENO.md` §4 todavía listaba "Tecnología" como sección `h2`,
contradiciendo el renombre a "Destacado" del mismo día; y en Obsidian, la
guía de imágenes por modelo con un título desactualizado y la guía de
estructura de secciones sin los 3 campos de texto SEO nuevos.

## 2026-08-22 — Raúl (12)

### Agregado — textos breves en Versiones, Exterior y Galería (SEO)
A raíz de revisar qué tan delgado es el texto real de la página de modelo
para SEO, se agregaron 3 campos nuevos al schema (`versionesTexto`,
`exteriorTexto`, `galeriaTexto` — `text`, máx. 160 caracteres, mismo patrón
que `seguridadTexto`) y se renderiza cada uno como un párrafo corto debajo
del título de su sección respectiva, solo si está cargado. Contenido real
del Corolla ya cargado y publicado en Sanity (~100 caracteres cada uno).
Es un primer paso, no resuelve el tema de contenido delgado por completo —
seguirá evaluándose más adelante.

## 2026-08-22 — Raúl (11)

### Cambiado — secciones condicionales por datos + sección "destacado" genérica
Motivo: cuando sale un modelo nuevo, a veces Toyota solo comparte parte de la
información y de todas formas hay que publicarlo. Antes, cualquier campo vacío
caía en un `FALLBACK` con texto/imágenes reales del Corolla — en otro modelo
eso mostraría contenido equivocado en vez de ocultar la sección. Se quitó el
`FALLBACK` por completo: cada sección de `/modelos/corolla` ahora se muestra
solo si su dato obligatorio ya está cargado en Sanity (intro, highlights,
versiones, exterior, destacado, seguridad, galería, rendimiento) — aparece
sola en cuanto se llena el campo, sin tocar código. También se corrigió que
el precio y las imágenes del Hero/destacado/rendimiento ya no caían en un
valor o imagen fija del Corolla cuando faltaban.

Aparte, se renombró la sección `id="tecnologia"` a `id="destacado"` (y el
comentario del código) para que quede claro que es un destacado genérico —
en Corolla es Toyota Safety Sense, pero en otro modelo podría ser cualquier
otro tema. El schema de Sanity ya usaba el nombre genérico (`destacadoTitulo`,
etc.); solo el `id` de la sección se había quedado con el nombre específico.

## 2026-08-22 — Raúl (10)

### Corregido — jerarquía de encabezados (h1–h3)
Auditoría completa de todos los `h1`/`h2`/`h3` del sitio. Se encontraron dos
saltos de nivel: el catálogo (`/modelos`) pasaba de `h1` directo a `h3` en las
tarjetas (`components/ui/ModeloCard.tsx`) — corregido a `h2`, igual que ya
hacían las tarjetas de Promociones. Los títulos de columna del Footer
(`components/layout/Footer.tsx`) usaban `h3` sin ningún `h2` de por medio en
ninguna página — corregido a `<p>`, ya que son labels visuales dentro del
landmark `<footer>`, no secciones del documento. Se documentó la regla
completa (qué va en `h1`/`h2`/`h3`) en `SISTEMA-DE-DISENO.md` §4, con espejo
en Obsidian, para que se siga igual al construir los 19 modelos restantes.

## 2026-08-22 — Raúl (9)

### Agregado — regla en AGENTS.md
Se agregó a `AGENTS.md` la instrucción de consultar `SISTEMA-DE-DISENO.md` antes
de cualquier decisión de diseño (ancho, breakpoints, colores, tipografía, jerarquía
de encabezados) o al crear un componente/sección nueva — para que quede como base
de las decisiones automáticamente, sin tener que pedirlo cada vez.

## 2026-08-22 — Raúl (8)

### Cambiado — reorganización de documentación
A raíz de la auditoría anterior, se replanteó por qué `RESUMEN-TECNICO.md` se
desactualiza tan seguido: mezclaba referencia estable (qué es cada plataforma,
cómo se relacionan) con estado que cambia todo el tiempo (qué está resuelto,
accesos confirmados, próximos pasos) — y ese segundo tipo de contenido requiere
edición manual constante, a diferencia de `CHANGELOG.md` (solo se agrega, nunca
se edita lo viejo) que por eso mismo nunca se desactualizó.

- `RESUMEN-TECNICO.md` (221 → 187 líneas): se quitó todo el contenido de estado
  vivo — la narrativa "Resuelto (fecha)" de cada sección ahora es una sola
  frase con pointer a `CHANGELOG.md`; la tabla de "Estado de accesos de Raúl"
  se quitó completa (ya vive en `PROYECTO.md` → Equipo); la sección 8 que
  repetía casi palabra por palabra el flujo de trabajo de `AGENTS.md` ahora
  solo lo referencia; se quitó la sección 10 completa ("Próximos pasos, en
  orden"), que a esta altura contradecía al resto del propio documento.
  También se corrigió "Rama principal: única rama en uso" — ya no es cierto,
  se crean ramas por tarea rutinariamente (se fusionan y no quedan activas).
- `PROYECTO.md`: absorbió el detalle operativo que sí vale la pena conservar
  (PAT de GitHub en el llavero de macOS, confirmación de 2 miembros en Sanity
  vía MCP) en la sección Equipo. También se aclaró que `/modelos/[slug]` es
  la plantilla de respaldo genérica, no equivalente a la página rica del
  Corolla — antes ambas aparecían igual de "completadas" en el checklist.

## 2026-08-22 — Raúl (7)

### Corregido — auditoría de documentación
A petición explícita, se auditó honestamente si `PROYECTO.md` y `RESUMEN-TECNICO.md`
seguían al día. `RESUMEN-TECNICO.md` tenía información arquitectónica falsa:
- Sección 4 (Imágenes) seguía describiendo las imágenes del Corolla como si vivieran
  en `public/images/` del repo, con una recomendación "a evaluar" de moverlas a
  Sanity — eso se resolvió el 21 de agosto, nunca se actualizó esta sección.
- Sección 5 (Base de datos) seguía diciendo que los datos del Corolla "no están en
  Sanity todavía" — también resuelto desde el 21 de agosto.
- Sección 10 tenía una lista de "próximos pasos" desactualizada que contradecía el
  resto del propio documento (pasos ya completados listados como pendientes).
- `PROYECTO.md` decía "Next.js 14" (el proyecto corre en Next.js 16).

Se corrigieron ambos documentos. También se actualizaron `CLAUDE.md` (local, no
versionado) y su espejo en Obsidian, y la memoria de sesión de Claude Code — tenían
el mismo tipo de drift (el visor 360° seguía mencionado en 700px en vez de 950px,
y la barra de destacados todavía se describía con emoji en vez del set de íconos
de marca).

## 2026-08-22 — Raúl (6)

### Cambiado
- Fuente de marca (ToyotaType) conectada a nivel sitio: se movió su carga de
  `app/modelos/corolla/page.tsx` a un módulo compartido (`app/fonts.ts`) y se
  aplica ahora en `app/layout.tsx` (clase en el `<body>`) — antes solo la
  página del Corolla la usaba y el resto del sitio caía en Arial/Helvetica
  del navegador.
- Se corrigieron 44 usos de `font-medium`/`font-bold` en el resto del sitio
  (home, Navbar, Footer, contacto, cotización, cita de servicio, catálogo de
  modelos, formularios) — pesos que no existen como archivo real en
  ToyotaType (solo tiene 400/600/900), así que antes de conectar la fuente a
  todo el sitio se cambiaron a `font-semibold` (600), el mismo criterio ya
  aplicado en el Corolla.
- `app/globals.css`: quitado el `font-family: Arial, Helvetica, sans-serif`
  del `body` — ya no hace falta, ToyotaType cubre todo el sitio con su propio
  fallback generado por Next.js.
- `SISTEMA-DE-DISENO.md` actualizado: el pendiente de "fuente solo en
  Corolla" queda resuelto.

## 2026-08-22 — Raúl (5)

### Agregado
- `SISTEMA-DE-DISENO.md` (raíz del repo, con copia espejo en Obsidian): documento
  de referencia técnica con ancho de página/breakpoints, colores y tipografía —
  pensado para que cualquier página nueva (otros modelos, home, servicios) parta
  de la misma base. Documenta también lo que falta: Header/Footer genéricos aún
  sin cerrar, y que la fuente de marca (ToyotaType) hoy solo aplica en la página
  del Corolla, no en el resto del sitio.

### Corregido — cerrar la base antes de replicar
Antes de seguir construyendo más modelos, se revisó si la base de diseño (no
solo el contenido) era consistente en todo el sitio:
- **Ancho de página**: la página del Corolla usaba `max-w-[1200px]`, mientras
  que el Navbar, el Footer y el resto del sitio usan `max-w-7xl` (1280px) —
  quedaban 80px de desalineado lateral. Se ajustó el Corolla a 1280px.
- **Breakpoint móvil**: el valor `880px` estaba repetido a mano como clase
  arbitraria (`max-[880px]:`/`min-[881px]:`) en 4 archivos. Se convirtió en una
  variable nombrada (`--breakpoint-desktop` en `app/globals.css`), habilitando
  las utilidades `desktop:`/`max-desktop:` — mismo comportamiento visual, ya
  no es un número mágico repetido.
- **Colores**: existían tokens de color ya definidos (`--toyota-red`, etc.)
  pero el código seguía repitiendo el hex a mano. Se reemplazaron todos los usos
  dentro de la página del Corolla y sus componentes (clases Tailwind, objetos
  `style={{}}` y atributos SVG vía `var(--token)`). Se agregó un token nuevo
  (`--toyota-red-dark`, #C5091A) para el tono hover del rojo de marca, que no
  tenía variable.
- **Tipografía**: se encontraron 2 usos de `font-medium` (peso 500) dentro del
  Corolla, peso que no existe como archivo real en la fuente ToyotaType (solo
  tiene 400/600/900 cargados) — el navegador lo aproximaba. Cambiados a
  `font-semibold` (600, el peso real más cercano).

## 2026-08-22 — Raúl (4)

### Quitado
- Campo `galeria` del schema `modelo` — era un campo genérico sin categorizar que no tenía
  relación con `galeriaExteriorDetalle`/`galeriaInteriorDetalle` (las que sí usa la página
  del Corolla). Solo lo consumía `app/modelos/[slug]/page.tsx`, la plantilla de respaldo
  genérica para modelos sin página dedicada — nunca se le cargó contenido porque el Corolla
  usa su propia página. Se quitó del schema, de la consulta GROQ, de esa plantilla genérica
  y del tipo `Modelo` para no dejarlo como campo huérfano al replicar a otros modelos.
- De paso se corrigió el tipo `categoria` en `types/index.ts`, que seguía con el enum viejo
  (sedan/suv/pickup/hatchback/hibrido/van/comercial) en vez de las 5 categorías reales del
  negocio ya aplicadas en el schema.

## 2026-08-22 — Raúl (3)

### Corregido
- Bug en el carrusel de versiones (`VersionesCarousel.tsx`): la última tarjeta perdía el
  borde derecho porque el desplazamiento del carrusel se calculaba por porcentaje
  (asumiendo un ancho de tarjeta que no coincidía exactamente con el CSS real), acumulando
  un desfase de unos pixeles. Se cambió a medir la distancia real entre tarjetas ya
  renderizadas y desplazar por esa cantidad exacta en px — elimina el desfase de raíz.
- Altura despareja entre tarjetas de versión: tenían `height: 100%` sin que el contenedor
  padre tuviera una altura definida, lo que rompía el `align-items: stretch` automático de
  Flexbox. Se quitó esa clase y ahora las tarjetas igualan su altura a la más alta,
  como debe ser por defecto.

### Agregado — auditoría de contenido antes de replicar a otros modelos
Antes de replicar el patrón del Corolla a los 19 modelos restantes, se hizo una revisión
completa de qué contenido de la página está realmente conectado a Sanity vs. hardcodeado
en el código (ver detalle de la conversación). Se encontró que buena parte de las secciones
—incluyendo campos que ya existían en el schema pero nunca se leían en el código
(`descripcion`, `caracteristicas`)— estaban fijas en `page.tsx`, lo cual habría heredado
los mismos huecos multiplicado por cada modelo nuevo.

- **Schema (`sanity/schemaTypes/modeloType.ts`):**
  - Nuevo campo `anio` (número) — reemplaza el texto fijo "Versiones 2026"; ahora "Versiones
    {año}" se lee de Sanity, así que en 2027 solo hay que editar el campo, no el código.
  - `categoria` actualizado a las 5 categorías reales del negocio (Sedanes & Hatchbacks,
    Suv's & Minivans, Pickup's & Comerciales, Toyota Gazoo Racing, Híbridos Eléctricos
    (HEV y PHEV)) — antes tenía un enum genérico (sedán/SUV/pickup/hatchback/híbrido) que no
    coincidía con las categorías reales del catálogo.
  - Nuevos campos de contenido por sección (grupo "Textos de sección" en el Studio):
    `heroSubtitulo`, `exteriorTitulo`, `destacadoEyebrow`/`destacadoTitulo`/`destacadoTexto`,
    `seguridadTitulo`/`seguridadTexto`/`seguridadItems`, `galeriaTitulo`,
    `rendimientoEyebrow`/`rendimientoTitulo`/`rendimientoTexto`/`rendimientoFilas`.
  - Campos `descripcion` (intro) y `caracteristicas` (barra de datos destacados debajo del
    Hero) ya existían pero nunca se consumían en el código — ahora sí.
- **`app/modelos/corolla/page.tsx`:**
  - Todas las secciones anteriores ahora leen de Sanity con un valor de respaldo (constante
    `FALLBACK`) que replica el contenido actual del Corolla, para que la página nunca se vea
    vacía si un campo aún no se llenó en Sanity.
  - `descripcion` se renderiza con `@portabletext/react` (nueva dependencia) en vez de texto
    fijo.
  - Barra de datos destacados (Motor/Pasajeros/Tracción/Tecnología): pasó de 4 tarjetas fijas
    con SVGs a un array dinámico con emoji como ícono — permite que cada modelo tenga datos
    distintos (ej. una pick-up podría mostrar "Capacidad de carga" en vez de "Pasajeros").
  - `<title>`/`<meta description>` (SEO) ahora usan `generateMetadata` leyendo
    `seoTitulo`/`seoDescripcion` de Sanity en vez de estar fijos.
  - Bugs puntuales corregidos: el `<h1>` decía "COROLLA" fijo en vez de usar `nombreModelo`;
    el `alt` de la imagen de Tecnología no estaba parametrizado; los links de cotización
    tenían `?modelo=corolla` fijo en dos lugares en vez de usar `slug.current`; el CTA final
    decía "tu Corolla" fijo en vez de interpolar el nombre real del modelo.
  - `components/ui/ModeloCard.tsx` y `app/modelos/page.tsx`: se quitó un mapeo de categorías
    con el enum viejo (ya no aplicaba con las 5 categorías reales) y se actualizó el filtro
    del catálogo a las categorías correctas.
- **Contenido:** se cargó y publicó en Sanity todo el contenido real del Corolla para los
  campos nuevos, para que la página deje de depender de los valores de respaldo en código.
- **Pendiente (deferido a propósito):** la sección "Modelos similares" sigue usando datos
  fijos de `lib/data/corolla.ts` con modelos que aún no existen como páginas reales — se
  deja así hasta que haya más de un modelo publicado en Sanity, momento en el que debe
  convertirse en una consulta real (excluyendo el modelo actual).

## 2026-08-22 — Raúl (2)

### Agregado
- Indicador de scroll horizontal en móvil, en la página del Corolla — al revisar el sitio en
  móvil se detectó que tanto el carrusel de "Versiones" como el listado de "Colores
  disponibles" requieren deslizar a la derecha sin ninguna señal visual de que hay más
  contenido:
  - `components/corolla/VersionesCarousel.tsx`: agregado fade (degradado blanco) en el borde
    derecho del carrusel móvil, que desaparece al llegar a la última tarjeta, más una fila de
    dots debajo (igual que ya tenía la versión de escritorio) sincronizada con la posición real
    del scroll — cada dot es clickeable para saltar a esa versión.
  - `components/corolla/ExteriorColores.tsx`: mismo fade en el borde derecho del listado de
    colores, con la misma lógica de ocultarse al llegar al último color.
  - Verificado en el navegador en viewport móvil (375px): el fade y los dots responden
    correctamente al hacer scroll.

## 2026-08-22 — Raúl

### Corregido
- `imagenPrincipal` del Corolla en Sanity: era un JPG de prueba casi cuadrado (1179×1193px)
  cargado directo en el Studio, que se recortaba mal en la tarjeta del catálogo (`ModeloCard.tsx`
  usa `aspect-[16/9]` con `object-cover`). Se generó una versión correcta en WebP 1200×675 (16:9),
  luego reemplazada por una segunda versión con mejor encuadre hecha por Raúl.
- `components/ui/ModeloCard.tsx`: faltaba la propiedad `sizes` en el `<Image>` — pedía la
  imagen a ancho completo de pantalla aunque la tarjeta ocupa solo un tercio en escritorio.
  Agregado `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"`.

### Cambiado
- Visor 360° (`app/modelos/corolla/page.tsx`): ancho de imagen solicitado a Sanity subido de
  700px a 950px — 700 dejaba sin margen a pantallas de alta densidad (iPhone Pro y similares,
  DPR 3x), donde el visor puede necesitar hasta ~1050-1170px físicos para verse nítido.
- `alt`/`aria-label` de imágenes en la página del Corolla (`HeroPicture`, `VersionesCarousel`,
  `ExteriorColores`, `Galeria`, imagen de rendimiento): tenían el texto "Corolla" fijo en el
  código. Se parametrizaron para recibir `nombreModelo` (derivado de `modelo.nombre` en Sanity)
  por props, para que al replicar el patrón a otro modelo no digan "Corolla" por error.

### Documentado
- Guía de imágenes por modelo (en Obsidian, `01 Proyectos/Sitio Web Cuautitlan/guia-imagenes-por-modelo.md`,
  no como archivo local a propósito): agregada convención de nombres de archivo
  (`[modelo]-[categoría].webp`) y aclaración de que el nombre de archivo NO afecta el SEO en
  este sitio (Sanity asigna URLs con hash, el `alt` en código es lo que sí importa para SEO).
  Carpeta local `uploads/` renombrada a `Imagenes Ejemplo Modelo/`, actualizada con las
  imágenes en su formato/resolución final (no las originales sin optimizar).

## 2026-08-21 — Raúl (3)

### Agregado
- Schema de Sanity (`modelo`): nueva pestaña "Detalle de página" con `heroDesktop`,
  `heroMobile`, `versiones` (nombre, precio, características, imagen — fusionado en un
  solo array), `coloresExterior` (label, hex, borde, imágenes del giro), `imagenDestacado`,
  `galeriaExteriorDetalle`, `galeriaInteriorDetalle`, `imagenRendimiento`.
- `lib/sanity/image.ts`: helper `sanityImgWidth()` para pedir a la CDN de Sanity una
  imagen ya redimensionada en vez de servir el asset original completo.

### Migrado
- Página del Corolla (`/modelos/corolla`) migrada de datos fijos en código
  (`lib/data/corolla.ts`) a Sanity: versiones, hero, visor 360° (7 colores × 16 ángulos),
  imagen del destacado (Toyota Safety Sense), galerías exterior/interior, e imagen de
  rendimiento. Documento del Corolla en Sanity cargado con las 138 imágenes originales
  subidas como assets y publicado.
- `lib/sanity/queries.ts` (`getModeloBySlug`): extendida para traer todos los campos
  nuevos del modelo.
- `components/corolla/VersionesCarousel.tsx`, `ExteriorColores.tsx`, `Galeria.tsx`:
  ya no importan datos fijos — reciben todo por props desde la página (Server Component
  async que consulta Sanity). El conteo de versiones/ángulos ahora es dinámico en vez de
  asumir siempre 6 versiones o 16 ángulos fijos.
- Galería sin descripción por imagen (antes tenía labels tipo "Vista ¾ frontal" que no
  se necesitaban) — alt text genérico por posición en su lugar.

### Optimizado
- Galería exterior/interior (12 imágenes): convertidas de JPEG (180–450 KB, 2048px de
  ancho) a WebP (58–152 KB, redimensionadas a 1400px) antes de subir a Sanity.
- Visor 360°: las imágenes se piden a Sanity ya redimensionadas (`sanityImgWidth`) en vez
  de servir el asset original de 1200px para un visor que se muestra como máximo a 520px —
  reduce el peso de las 16 imágenes por color. (Ancho ajustado de 700 a 950px el 22 de
  agosto — ver entrada de esa fecha.)

## 2026-08-21 — Raúl (2)

### Documentado
- Acuerdo de flujo de trabajo entre Raúl y Beto: rama por tarea + `git pull` antes de
  empezar + registro en `CHANGELOG.md`, sin Pull Request con aprobación humana obligatoria
  (se descartó a propósito — ninguno de los dos tiene el conocimiento técnico para revisar
  código del otro). Agregado a `AGENTS.md` (para que cualquier sesión de Claude Code lo
  aplique automáticamente), y actualizado en `RESUMEN-TECNICO.md` y `PROYECTO.md` para
  reemplazar la versión anterior de Beto que sí mencionaba Pull Request con revisión cruzada.

## 2026-08-21 — Raúl

### Corregido
- `next.config.ts`: las imágenes de Sanity (`cdn.sanity.io`) fallaban al cargar en
  `next/image` porque el hostname no estaba permitido (`Invalid src prop ... hostname
  "cdn.sanity.io" is not configured`). Afectaba las tarjetas de modelos en `/modelos`.
  Se agregó `cdn.sanity.io` a `images.remotePatterns`. Verificado: la imagen ahora
  responde `200 OK` vía `/_next/image`.

### Agregado
- Repo clonado y entorno local confirmado funcional (`npm install`, `.env.local`,
  `npm run dev` — homepage y `/modelos/corolla` cargan sin errores).
