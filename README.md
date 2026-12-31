# y4ll-GoldHEN-WebKit

**WebKit Universal para PlayStation 4 compatible con GoldHEN**

Proyecto modular y ligero diseñado para ejecutarse en el navegador de la PS4. Ofrece una interfaz profesional inspirada en el diseño original de PlayStation 4, detección automática de firmware y arquitectura modular para añadir herramientas sin reconstruir todo el proyecto.

---

## Objetivo

Crear un entorno WebKit universal que funcione junto a GoldHEN en:

- PS4 FAT / Slim / Pro
- Múltiples versiones de firmware
- Con detección automática de capacidades y limitaciones

**No es un host de exploit.** Es una interfaz y entorno de herramientas que se ejecuta después de que GoldHEN esté cargado (o que informe claramente cuando no lo está).

---

## Características

- Diseño estilo PS4 (fondo negro + azul PlayStation)
- Detección automática de firmware mediante User-Agent
- Arquitectura modular (fácil añadir herramientas)
- Optimizado para el navegador WebKit de PS4 (sin JIT, memoria limitada)
- Navegación pensada para DualShock 4
- Sin dependencias externas obligatorias
- Mensajes claros cuando una función no es compatible

---

## Estructura del proyecto

```
y4ll-GoldHEN-WebKit/
├── index.html
├── css/
│   └── main.css
├── js/
│   ├── core/
│   │   ├── detector.js
│   │   ├── ui.js
│   │   └── storage.js
│   ├── modules/
│   │   ├── system-info.js
│   │   ├── goldhen.js
│   │   ├── tools.js
│   │   ├── compatibility.js
│   │   └── docs.js
│   └── app.js
├── docs/
│   ├── compatibility.md
│   └── installation.md
└── README.md
```

---

## Instalación / Uso

1. Abre el navegador de la PS4
2. Navega a la URL de este proyecto (GitHub Pages o host propio)
3. El sistema detectará automáticamente el firmware y mostrará la interfaz

Para uso offline se puede servir con cualquier servidor estático simple.

---

## Desarrollo

Trabajo por fases:

1. Investigación técnica y compatibilidad
2. Arquitectura del WebKit
3. Diseño de interfaz
4. Desarrollo de funciones
5. Pruebas en diferentes firmwares
6. Optimización y documentación

---

## Créditos

- Proyecto desarrollado por **Y4ll**
- Inspirado en el diseño original de PlayStation 4
- Compatible con GoldHEN (SiSTRo)

---

## Licencia

MIT License
