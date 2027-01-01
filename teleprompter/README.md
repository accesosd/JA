# Teleprompter

Teleprompter para Teams, Zoom, Google Meet y cualquier otra videollamada. Es un solo archivo: descarga `index.html` y ábrelo con Chrome o Edge en el computador.

1. Pega tu guion.
2. Pulsa **Abrir ventana flotante** y arrástrala justo debajo de la cámara. Queda encima de la videollamada.
3. Pulsa **Iniciar**, acepta el permiso del micrófono y habla: el texto te sigue y espera cuando callas. La rueda del ratón mueve el texto a mano.
4. Si prefieres velocidad fija, desactiva "Avanzar siguiendo mi voz".

**Al presentar, comparte solo una ventana o pestaña.** Si compartes la pantalla completa, los demás verán el teleprompter.

- Los guiones se guardan en el navegador, no en un servidor.
- "Avanzar siguiendo mi voz" necesita internet y micrófono; el navegador puede enviar el audio a su servicio de reconocimiento.
- En Firefox y Safari la ventana puede no quedar encima de las demás.

## Versión instalable para Windows

La carpeta `desktop` tiene una aplicación de escritorio con la misma página. Añade tres cosas:

- No aparece cuando compartes la pantalla completa (Windows 10 versión 2004 o posterior).
- Reconoce tu voz en español dentro del computador, sin enviar el audio a internet.
- Atajos desde cualquier programa: Ctrl+Shift+Espacio inicia o pausa; Ctrl+Shift+Re Pág y Av Pág saltan de párrafo.

GitHub crea y prueba el instalador en cada cambio: pestaña **Actions**, última ejecución de "Instalador del teleprompter", archivo `Teleprompter-Instalador`. No está firmado, así que Windows mostrará un aviso: **Más información** y luego **Ejecutar de todas formas**.

Para probarla en desarrollo: `npm install` y `npm start` dentro de `desktop`.
