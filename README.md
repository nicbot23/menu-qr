# Carta de postres 💌

Web en Next.js con una "carta de postres" cuyos nombres, leídos en orden, forman un mensaje que termina en la pregunta final.

## Cómo verla en tu computador

```bash
npm install
npm run dev
```

Abre http://localhost:3000 (en el celular: usa la IP de tu computador, ej. http://192.168.x.x:3000, estando en la misma red Wi‑Fi).

## Qué cambiar (todo está en `app/config.js`)

- **Nombre y logo del restaurante:** `restaurante.nombre`, `subtitulo`, `monograma`.
  Para un logo real, guarda la imagen como `public/logo.png` y pon `logo: "/logo.png"`.
- **Postre especial:** `postreEspecial` = el nombre del plato que ella va a escoger (ej. `"Tiramisú clásico"`).
  Ese abre «¿Cómo lo quieres?» y luego los mensajes finales; los demás dicen «aún no está disponible».
- **Opciones de «¿Cómo lo quieres?»:** `comoLoQuieres.opciones`.
- **Portada:** textos en `portada`.
- **Postres:** nombre (fragmento de la frase), plato, descripción y precio.
- **Fotos:** campo `imagen` de cada postre (ver sección Fotos).
- **WhatsApp:** `whatsapp.numero` (con 57 delante) y `whatsapp.mensaje`.
- **Textos finales:** `final` (pregunta, cita de Cantares 5:2, etc.).

## Publicarla en Render (para el código QR)

El repositorio de GitHub puede ser **privado**: Render se conecta a tu cuenta de GitHub y ve tus repos privados.

1. Sube esta carpeta a un repositorio nuevo en GitHub.
2. En https://dashboard.render.com → **New** → **Static Site** → elige el repositorio.
3. Configura:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `out`
4. **Deploy**. En 1–2 minutos te da una URL tipo `https://menu-postres.onrender.com`.
5. Con esa URL genera el código QR.

(Alternativa: **New → Blueprint** usa el archivo `render.yaml` y lo configura solo.)

Los sitios estáticos de Render son gratis y no se "duermen", así que la página abre al instante.

## Fotos

Las fotos son de Unsplash (licencia libre) y se cargan desde su servidor. Si prefieres tenerlas dentro del proyecto,
descárgalas a `public/postres/` y cambia el campo `imagen` en `app/config.js` (ej. `imagen: "/postres/tarta.jpg"`).
