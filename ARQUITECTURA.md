# Arquitectura de Dabbar

## Decisión 001 · Mantener un producto independiente

Dabbar tiene su propio repositorio, ciclo de versiones, almacenamiento y permisos. No depende de Shvila, de agentes personales ni de sus memorias. El prototipo publicado conserva su origen y su almacenamiento. Una versión nueva debe demostrar compatibilidad antes de reemplazarlo.

## Qué pertenece a cada sistema

| Información | Fuente de referencia | Regla |
|---|---|---|
| ID, título y estado del ítem externo | Sistema del equipo | Al inicio se carga una referencia manual. Una futura importación indicará origen y hora. |
| Decisión, responsable y próximo paso | Dabbar | Cambiar el seguimiento local no modifica un ticket externo. |
| Bloqueo | Dabbar | Registrar motivo y quién puede resolverlo. Cerrar un bloqueo no cierra el ítem externo. |
| Resumen diario | Vista derivada | La persona lo revisa y decide si lo comparte. No se envía automáticamente. |

## Diseño propuesto para el piloto

Una aplicación web local con interfaz, reglas de seguimiento y persistencia separadas. Cada registro tiene identificador interno, proyecto, referencia externa opcional, decisión, próxima acción, responsable, fecha de seguimiento, estado y motivo de bloqueo. Dos proyectos pueden repetir el número de ticket. La fecha se interpreta en el calendario local del usuario. Los cerrados quedan en el historial.

La primera integración propuesta es un adaptador de lectura para Azure DevOps. Mantener el identificador compuesto por organización, proyecto e ID externo. Si falla una consulta, conservar la última lectura con su hora y distinguirla de los datos escritos por el usuario. No almacenar tokens en el navegador ni en Git.

## Migración del tablero original

1. Obtener una copia exportada con casos ficticios y conservar el original intacto.
2. Documentar versiones y mapear ítems, checklists, dailies, preferencias y vínculos sin descartar campos desconocidos en silencio.
3. Validar en almacenamiento aislado. Comparar cantidades, relaciones e historial antes de ofrecer la importación.
4. Rechazar versiones no reconocidas sin sobrescribir. Probar restauración y reversión. Hasta entonces mantener ambos entornos separados.

## Antes de un piloto con datos reales

Definir permisos con el equipo responsable. Validar aislamiento entre organizaciones, control de acceso, borrado, retención, exportación y recuperación. Si el trabajo colaborativo se confirma, evaluar un servicio único con API y base relacional. Cada operación verificaría pertenencia al espacio de trabajo. Probar con dos organizaciones y rechazar accesos cruzados. No habilitar escritura en plataformas externas sin aprobación explícita y trazabilidad.
