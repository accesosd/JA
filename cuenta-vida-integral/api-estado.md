# Estado de la conexión con la API

| Dato | Valor |
|---|---|
| Cuenta | @somos.vida.integral (Somos Vida Integral) |
| ID de la cuenta de Instagram | `17841479783358688` |
| App de Meta | Vida Integral Publicador (modo desarrollo) |
| Configuración | API de Instagram con inicio de sesión unificado · token de usuario del sistema (no caduca) |
| Dominio | `graph.facebook.com` (v21.0) |
| Token | Guardado como secreto en el entorno de Claude Code `accesosd-ja`; no está en el repositorio |
| Verificado | 13 dic 2026: lectura OK; publicación OK (cuota de 100 publicaciones cada 24 h) |

## Pendiente
- [x] Repositorio público `accesosd/vidaintegral-media` (rama `main`) para alojar las imágenes.
- [x] Foto de perfil.
- [ ] Bio (la API no puede cambiarla: se hace desde Instagram).

## Notas técnicas
- La API solo acepta **JPEG** para imágenes: convertir los PNG con `ffmpeg -i in.png -q:v 2 out.jpg`.
- Usar URLs fijadas al commit (`raw.githubusercontent.com/accesosd/vidaintegral-media/<sha>/...`): la rama tarda unos minutos en refrescar la caché.
- Prueba del 13 dic 2026: contenedor creado desde el repositorio con estado `FINISHED`, sin publicar.

## Reglas de publicación
- Nada se publica sin la aprobación del lote semanal.
- Viernes: antes de la puesta de sol. Sábado: no se publica.
- Comentarios: se responden solo los simples; oración delicada, críticas fuertes o señales de crisis se escalan.

## Registro de publicaciones
| Fecha (UTC) | Pieza | Tipo | Enlace |
|---|---|---|---|
| 2026-12-13 07:39 | 03 · Post de bienvenida (prueba pedida por el dueño) | Imagen | https://www.instagram.com/p/Dg4XOiPDm6B/ |
| 2026-12-13 07:48 | 03 · Post de bienvenida corregido (sin "adventista") | Imagen | https://www.instagram.com/p/Dg4YMMtDMKq/ |

> La publicación del 07:39 (Dg4XOiPDm6B) fue borrada por el dueño desde la app (13 dic 2026).
| 2026-12-13 03:26 | prueba reel 01 con voz | contenedor 17875075833659446 FINISHED, sin publicar | — |
| 2026-12-13 08:28 | 01 | REEL | https://www.instagram.com/reel/Dg4cuBEusuv/ |
> El reel 01 de revisión (Dg4cuBEusuv) ya no está en el perfil (comprobado el 13 dic 2026, 7:58 p. m.); se volverá a publicar el 4 de enero junto con el 02.
