# Conectar @somos.vida.integral para que Claude la maneje

Claude no puede iniciar sesión en Instagram con tu usuario y contraseña (Instagram lo bloquea, y además es inseguro). La vía oficial es la **API de Instagram**: tú autorizas una vez y Claude puede publicar, leer y responder comentarios y ver estadísticas. La contraseña nunca se comparte.

## Qué hace la API y qué no
| Se puede hacer por API | Lo tienes que hacer tú desde la app |
|---|---|
| Publicar carruseles, posts y reels | Foto de perfil, bio, enlace |
| Leer y responder comentarios; ocultar spam | Destacadas |
| Leer y responder mensajes privados | Historias con stickers (encuestas, preguntas) |
| Ver estadísticas (alcance, guardados, etc.) | Música de la biblioteca de Instagram en los reels |

## Paso 1. La cuenta debe ser profesional
Instagram → Configuración → *Tipo de cuenta y herramientas* → *Cambiar a cuenta profesional* → **Creador**.

## Paso 2. Crear la app en Meta (10 min, una sola vez)
1. Entra a **developers.facebook.com** con tu Facebook o Instagram → *Mis apps* → **Crear app**.
2. Nombre: `Vida Integral Publicador`. Caso de uso: el de **administrar mensajes y contenido de Instagram** (Instagram API). Tipo: *Negocio*.
3. Dentro de la app: *Instagram* → **Configuración de la API con inicio de sesión de Instagram** → *Generar tokens de acceso* → **Agregar cuenta** → inicia sesión con **somos.vida.integral** y acepta los permisos:
   - `instagram_business_basic`
   - `instagram_business_content_publish`
   - `instagram_business_manage_comments`
   - `instagram_business_manage_messages`
4. Si te pide aceptar una invitación de evaluador: Instagram → Configuración → *Apps y sitios web* → aceptar.
5. Copia el **token de acceso** que aparece. **No lo pegues en el chat.** Claude te mostrará un formulario seguro para guardarlo.
6. La app puede quedarse en *modo desarrollo*: para manejar tu propia cuenta no hace falta revisión de Meta.

El token dura **60 días**. Claude te avisará antes de que venza para que generes uno nuevo (botón *Generar token* en el mismo lugar).

## Paso 3. Un lugar público para las imágenes
La API no recibe archivos: necesita un **enlace público** de cada imagen o video. La forma más simple:
1. En GitHub crea un repositorio **público** llamado `vidaintegral-media` (vacío).
2. Dale acceso a la app de Claude en GitHub (Settings → Integrations → Claude → incluir ese repositorio).
3. Claude subirá ahí las imágenes de cada publicación justo antes de publicarlas.

Solo contendrá las imágenes que de todos modos van a ser públicas en Instagram.

## Paso 4. Avisar a Claude
Escribe "listo" en la conversación. Claude:
1. Te mostrará el formulario seguro para el token (dominio `graph.instagram.com`).
2. Pedirá tu aprobación para permitir ese dominio en el entorno.
3. Hará una prueba de solo lectura (nombre de la cuenta y seguidores) antes de publicar nada.

## Cómo funcionará después
- **Domingo:** Claude prepara el lote semanal y te envía la vista previa.
- **Tu aprobación:** respondes "ok" (o pides cambios). Nada se publica sin ese ok, al menos durante el primer mes.
- **Publicación:** Claude deja programado cada envío a su hora (la API no tiene programador propio) y publica en el momento.
- **Comentarios:** revisión diaria. Las preguntas simples se responden con la voz de la cuenta; peticiones de oración delicadas, críticas fuertes o cualquier señal de crisis se te pasan a ti, sin responder.
- **Reels:** se publican cuando el video esté editado. Opciones: (a) subes el video editado a una carpeta de Google Drive y Claude lo publica; (b) Claude genera reels de texto animado, sin b-roll, para no depender de la edición.
- **Mensual:** informe de estadísticas y ajustes del plan.
