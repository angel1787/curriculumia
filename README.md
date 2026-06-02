# CurriculumIA

Proyecto Next.js + TypeScript + Tailwind basado en la estructura de la web original, adaptado a `curriculumia.online`.

## Herramientas incluidas

| Herramienta | Ruta | Funcion |
| --- | --- | --- |
| CV IA | `/generador-cv` | Genera un curriculum profesional |
| Carta IA | `/carta-presentacion` | Crea cartas de presentacion personalizadas |
| CV ATS | `/cv-ats` | Optimiza el CV para sistemas ATS |
| LinkedIn IA | `/perfil-linkedin` | Genera titular, acerca de y skills para LinkedIn |

## Configuracion

1. Instala dependencias:

```bash
npm install
```

2. Crea `.env.local`:

```bash
ANTHROPIC_API_KEY=tu_clave_aqui
```

3. Ejecuta en local:

```bash
npm run dev
```

4. Abre:

```txt
http://localhost:3000
```

## Descargas

El resultado generado permite:

- Copiar texto.
- Abrir impresion para guardar como PDF.
- Descargar un archivo `.doc` compatible con Microsoft Word.

## Monetizacion

El proyecto conserva el script de Google AdSense con el publisher:

```txt
ca-pub-4188117780979840
```

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- Anthropic API
- Vercel Analytics
