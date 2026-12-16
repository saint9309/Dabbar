# Hoja de ruta orientada a evidencia

Los hitos son propuestas. Los plazos se cuentan desde el inicio del piloto. Los objetivos de prueba todavía no son resultados.

| Orden | Entrega | Cómo decidir si avanzar |
|---|---|---|
| 1 · Semana 1 | Probar con un PO el ciclo desde la decisión hasta la daily. | Puede completar el caso sin ayuda y explicar qué queda pendiente. |
| 2 · Semana 2 | Observar el mismo flujo con BA y PM. | Distinguir campos comunes de necesidades de cada rol. Corregir primero la principal causa de abandono. |
| 3 · Semanas 3 y 4 | Probar uso repetido y oferta de piloto. | Aplicar los criterios del [plan de validación](PILOTO.md). |
| 4 · Condicional | Importación del tablero original y lectura desde Azure DevOps. | Priorizar si la doble carga es la principal fricción y existe un entorno autorizado. |
| 5 · Condicional | Espacios compartidos y suscripción por equipo. | Exigir evidencia de compra y pruebas de aislamiento antes de incorporar datos reales. |

## Backlog inicial

| ID | Necesidad | Prueba de aceptación |
|---|---|---|
| DAB-01 | Como PO quiero documentar un acuerdo. | Guardar proyecto, decisión, acción, responsable y fecha. Al recargar, el registro sigue disponible con la misma referencia. |
| DAB-02 | Como BA quiero identificar una aclaración bloqueante. | Exigir motivo al bloquear. El resumen identifica motivo y responsable. Al resolver, deja de figurar entre los bloqueos. |
| DAB-03 | Como PM quiero revisar compromisos por proyecto. | Filtrar por proyecto, distinguir vencidos y excluir cerrados de los pendientes sin perder historial. |
| DAB-04 | Como PO quiero preparar la daily. | El resumen refleja el proyecto elegido, contiene los bloqueos y próximos pasos, y permite copiar el texto sin enviarlo. |
| DAB-05 | Como usuario quiero trasladar el seguimiento. | Exportar, importar en un espacio vacío y comparar registros. Un archivo inválido conserva el estado anterior. |
| DAB-06 | Como usuario del tablero anterior quiero conservar mis datos. | Hacer una prueba reversible con una copia ficticia y verificar ítems, tareas y dailies. |
| DAB-07 | Como PO quiero evitar la doble carga. | Leer un ítem de prueba con permiso de solo lectura. Una segunda actualización no duplica el ítem ni pisa decisiones locales. |

**Fuera del primer piloto.** Grabación de reuniones, escritura en sistemas externos, IA generativa, facturación y soporte para múltiples proveedores. Revisar esta lista después de observar el uso.
