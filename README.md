# A los pies de Jesús

Experiencia de oración de **LA ESPERANZA TIENE NOMBRE: JESÚS**, para la Iglesia Adventista Riverside, 1104 NE Vivion Rd, Kansas City, MO 64118.

## Privacidad y alcance

Las peticiones se envían exclusivamente a **Netlify Forms**, al formulario **peticiones**. No hay registro de usuarios, panel administrativo propio, almacenamiento local, base de datos adicional, analítica ni seguimiento. El texto permanece únicamente en memoria durante la escritura y los reintentos; desaparece de la interfaz tras una respuesta exitosa. El hosting puede procesar registros técnicos: no se promete anonimato absoluto. No se solicitan datos de identidad.

La vista previa local **no almacena peticiones en Netlify** y no muestra éxitos simulados. La recepción real necesita un despliegue en Netlify con detección de formularios activada. No se han verificado entregas reales en un proyecto de Netlify desde este entorno. No hay correos automáticos configurados.

## 1. Exportar a GitHub

Conecta este repositorio a GitHub y luego impórtalo en Netlify. Conserva `src/assets/belen-export.webp`: es el paisaje portable incluido en el despliegue.

## 2. Importar en Netlify

En Netlify elige **Add new project → Import an existing project**, conecta GitHub y selecciona este repositorio.

## 3. Configurar la compilación

- Comando: `npm run build`.
- Directorio publicado: `dist`.
- Node.js: 22 o posterior.
- `netlify.toml` contiene las opciones del despliegue y la reescritura de rutas.

La aplicación mantiene React, TypeScript, Tailwind y TanStack Start. Las páginas `/` y `/proyeccion` se generan como HTML estático; Netlify no necesita ejecutar un servidor de la aplicación. `postbuild` copia `dist/client` a `dist` e inserta el formulario de `index.html` fuera de la aplicación React. También verifica que `dist/index.html` incluya `data-netlify="true"` y `name="peticiones"`. El formulario estático y el visible comparten los campos `form-name`, `bot-field` y `peticion`.

No ejecutes solo `vite build` para exportar: `npm run build` también ejecuta la preparación final.

## 4. Activar Netlify Forms

Después del primer despliegue, abre **Forms** en Netlify y activa la detección de formularios. La ubicación exacta del control puede variar con la versión de su panel. Revisa que aparezca **peticiones**. Netlify puede aplicar sus límites de plan y protección contra spam.

## 5. Volver a desplegar

Cuando la detección esté activa, cambia en `netlify.toml`:

```toml
VITE_NETLIFY_FORMS_ENABLED = "true"
```

Guarda el cambio en GitHub y vuelve a desplegar. `VITE_NETLIFY_EXPORT = "true"` debe mantenerse en Netlify para incluir el paisaje estático. El indicador de recepción no verifica por sí mismo la configuración de Netlify: el siguiente ensayo es imprescindible.

## 6. Enviar una petición de prueba

Abre el dominio **publicado por Netlify**, escribe una petición sin datos reales, por ejemplo «Prueba de recepción, puede eliminarse», y pulsa **ENTREGAR MI PETICIÓN**. Comprueba que aparezca la confirmación. Si falla, el texto se conserva en la pestaña y puedes reintentar. No se almacena en localStorage o sessionStorage.

## 7. Confirmar la recepción

En el panel privado de Netlify abre **Forms → peticiones** y busca la petición de prueba. Revisa también la clasificación de spam. Solo cuando la encuentres está confirmada la recepción real. Elimina únicamente esa petición de prueba. Si no aparece, no invites a los asistentes todavía: revisa detección, nuevo despliegue y el indicador de recepción. No hay notificaciones por correo configuradas; si las deseas, adminístralas directamente desde las opciones de Netlify Forms.

## 8. Fecha y zona horaria

Edita `src/config/event.ts` y vuelve a desplegar:

```ts
date: '2026-12-19',
timeZone: 'America/Chicago',
startTime: '16:00',
prayerTime: '18:00',
```

El sábado 19 de diciembre de 2026, las 16:00 de Kansas City corresponden a `2026-12-19T22:00:00Z` y las 18:00 a `2026-12-20T00:00:00Z`. La conversión utiliza la zona IANA, no la zona del teléfono. Si fecha o zona no están confirmadas, usa `null` y no se muestra un contador inventado. La fecha en los textos visibles también debe actualizarse si cambia el día.

- Antes de las 16:00: contador hasta la apertura; peticiones abiertas.
- De 16:00 a 17:59:59: contador hasta la oración; peticiones abiertas.
- A partir de las 18:00: se oculta el formulario y se anuncia el momento de orar.

El reloj del dispositivo debe ser correcto; no se consulta una fuente externa de hora. La fase se actualiza cada segundo y al cargar la página.

## 9. Proyección

Abre `https://TU-DOMINIO-NETLIFY/proyeccion` directamente. Usa el icono superior derecho para entrar o salir de pantalla completa, si el navegador lo permite. La pantalla panorámica 16:9 muestra un QR que apunta al origen real del sitio y se sincroniza con la configuración de la portada. Al comenzar la oración desaparece el QR. Nunca se muestra el contenido de las peticiones.

Prueba el QR con un teléfono después del despliegue: no distribuyas un QR generado en localhost o en una vista previa restringida.

## 10. Exportar e imprimir

Desde **Forms → peticiones**, consulta las peticiones y usa la exportación CSV disponible en Netlify. Abre el CSV en una hoja de cálculo e imprime únicamente las peticiones. Protege tanto impresiones como archivos descargados; no los publiques ni los compartas con servicios adicionales. No hay un panel personalizado ni endpoints que expongan el contenido.

## 11. Cerrar la recepción

El cierre visual a las 18:00 **no bloquea envíos HTTP directos**. A esa hora desactiva la recepción del formulario desde Netlify. Si la plataforma no permite desactivar solo ese formulario, desactiva la detección/recepción correspondiente siguiendo sus controles actuales y comprueba con un envío directo que ya no se reciben peticiones. Para un cierre estricto automático de solicitudes directas se requeriría una validación adicional del lado de servidor; no está implementada en este sitio estático.

Netlify valida y procesa los envíos, pero el límite de 3000 caracteres y el cierre horario del navegador no son barreras de seguridad para un cliente directo. El honeypot es una protección básica, no protección absoluta. No se despliega ningún servidor adicional, en cumplimiento del encargo.

## 12. Eliminar después del evento

Desde el panel privado de Netlify elimina manualmente las peticiones después de preparar la oración y la entrega simbólica. Elimina también CSV, copias impresas y cualquier copia descargada según el proceso que defina la iglesia. La aplicación no afirma que la quema física ni la eliminación digital hayan ocurrido: son tareas manuales de los responsables.

## Contador opcional

El contador consulta Netlify Forms mediante `netlify/functions/petition-count.mjs` y expone al navegador **exclusivamente** `{ "count": entero }`. Para activarlo, configura en Netlify estas variables privadas del entorno:

- `NETLIFY_ACCESS_TOKEN`: token personal de API de Netlify.
- `NETLIFY_SITE_ID`: ID del sitio que contiene el formulario.
- `NETLIFY_FORMS_FORM_ID` (opcional): ID del formulario `peticiones`. Si se omite, la función lo busca por nombre.

Mantén `VITE_PETITION_COUNT_ENABLED = "true"` solo en el despliegue que debe mostrar el contador. Nunca uses el token de Netlify como variable `VITE_*`: debe permanecer disponible únicamente para la función del servidor. El contador se actualiza cada minuto y no muestra ni consulta el texto de las peticiones.

## Desarrollo y pruebas

```sh
npm install
npm run dev
npm test
```

Las pruebas verifican las fases y zona horaria, el límite de caracteres, la codificación de Netlify, honeypot, fallos, conservación del texto y bloqueo de duplicados. Prueba también Android, iPhone, lectores de pantalla y un proyector antes del evento. Se respeta la preferencia de movimiento reducido.
