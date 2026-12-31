# Tabla de Compatibilidad

## Estado actual (Diciembre 2026)

| Rango de Firmware | Estado general              | Notas                                      |
|-------------------|-----------------------------|
| 9.00 – 11.02      | Maduro                      | Cadenas WebKit estables + GoldHEN          |
| 11.50 – 13.00     | Bueno                       | Hosts actualizados disponibles             |
| 13.02 – 13.52     | Bueno                       | Slopkit / Afterglow                        |
| 14.00 – 14.02     | Reciente                    | Estabilidad variable según consola         |
| 14.04 – 14.05     | Nuevo (2026)                | Cadenas nuevas, en mejora continua         |

> **Nota importante:** Este proyecto **no** es un host de exploit.  
> La compatibilidad real depende del host utilizado para cargar GoldHEN y de la versión de GoldHEN instalada.

## Limitaciones del navegador WebKit de PS4

- Sin JIT (desde firmwares tempranos)
- Memoria muy limitada
- WebGL no soportado
- Soporte parcial de CSS moderno
- AppCache con comportamiento irregular según firmware

## Detección automática

El sistema detecta el firmware parseando el `navigator.userAgent`:

```
Mozilla/5.0 (PlayStation; PlayStation 4/14.00) AppleWebKit/605.1.15 ...
```
