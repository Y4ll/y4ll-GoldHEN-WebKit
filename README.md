# y4ll-GoldHEN-WebKit

**WebKit Universal para PlayStation 4 compatible con GoldHEN**

Proyecto modular y ligero diseñado para ejecutarse en el navegador de la PS4. Ofrece una interfaz profesional inspirada en el diseño original de PlayStation 4, detección automática de firmware y arquitectura modular.

**Versión actual:** `v0.2.0`

---

## Objetivo

Crear un entorno WebKit universal que funcione junto a GoldHEN en:

- PS4 FAT / Slim / Pro
- Múltiples versiones de firmware
- Con detección automática de capacidades y limitaciones

> **Importante:** Este proyecto **no es un host de exploit**. Es una interfaz y entorno de herramientas que se usa después de que GoldHEN esté cargado.

---

## Características (v0.2)

- Diseño estilo PS4 (fondo negro + azul PlayStation)
- Detección automática de firmware mediante User-Agent
- Arquitectura modular con catálogo de herramientas
- Filtrado de módulos según firmware detectado
- Navegación optimizada para DualShock 4
- Sin dependencias externas
- Mensajes claros de compatibilidad y limitaciones

---

## Uso rápido

### GitHub Pages (recomendado)

1. Ve a **Settings → Pages** del repositorio
2. Source: **Deploy from a branch**
3. Branch: `main` / root
4. Guarda

Luego abre en el navegador de la PS4:

```
https://y4ll.github.io/y4ll-GoldHEN-WebKit/
```

### Local

```bash
python3 -m http.server 8080
```

Abre `http://IP-DE-TU-PC:8080` en el navegador de la PS4.

---

## Estructura

```
y4ll-GoldHEN-WebKit/
├── index.html
├── css/main.css
├── js/
│   ├── core/          (detector, ui, storage)
│   ├── modules/       (system, goldhen, tools, compatibility)
│   └── app.js
├── docs/
└── README.md
```

---

## Créditos

- Desarrollado por **Y4ll**
- Compatible con GoldHEN (SiSTRo)
- Diseño inspirado en la interfaz original de PlayStation 4

---

## Licencia

MIT
