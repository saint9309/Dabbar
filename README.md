# Dabbar · De la reunión a la daily

**¿Quién autoriza una devolución excepcional?** El equipo ya acordó habilitar devoluciones parciales, pero el ticket no responde esa pregunta. Dabbar permite que quien coordina el proyecto registre la decisión, asigne el próximo paso y lleve el bloqueo a la reunión diaria.

[**Probar la demo en el navegador**](https://saint9309.github.io/Dabbar/Dabbar.html) · [Propuesta comercial](PROPUESTA.md) · [Criterios de aceptación](ROADMAP.md) · [Pruebas](dabbar.test.cjs)

## Probá el caso de la tienda

Usá datos ficticios. No necesitás una cuenta ni conectar herramientas del equipo.

1. Abrí la demo, elegí **Probar con ejemplos** y filtrá por **Tienda**. Si ya hay registros, usá **Datos y copias → Agregar ejemplos ficticios**.
2. Buscá **ADO #142**. El resumen indica que Ana debe confirmar quién autoriza las excepciones y que falta la aprobación de Finanzas. El caso del proyecto Portal queda fuera.
3. En **Editar**, cambiá el estado a **Cerrado** y guardá. El bloqueo desaparece del borrador, pero el acuerdo sigue en **Cerrados**. El pendiente #149 continúa abierto.

Podés editar y copiar el resumen. Al cambiar de proyecto o guardar un acuerdo, la aplicación lo vuelve a generar. Nada se envía al equipo automáticamente.

## Decisiones de producto

| Decisión | Qué permite comprobar |
| --- | --- |
| Pedir un motivo al bloquear | Si otra persona entiende qué falta sin reconstruir toda la conversación. |
| Separar el acuerdo del ticket | Si alcanza con una referencia manual antes de invertir en una integración. |
| Preparar un texto editable con reglas | Si el resumen resulta útil sin grabar reuniones ni enviar contenido a un modelo. |

El prototipo funciona en una sola pestaña y guarda los datos en el navegador. No ofrece colaboración en tiempo real, conexión activa con Azure DevOps, IA generativa ni cobros. El [plan de validación](PILOTO.md) define qué medir antes de ampliar el alcance. No presenta resultados de clientes.

## Ejecutá la demo localmente

Descargá el ZIP desde **Code → Download ZIP**, extraelo y abrí [Dabbar.html](Dabbar.html) en un navegador moderno. Al mover el archivo, cambiar de navegador o pasar de la web a la copia local, los datos no se trasladan solos. Exportá un JSON antes de cambiar de ubicación. La importación solo admite respaldos de esta demo y reemplaza los registros tras tu confirmación.

Para verificar las reglas de negocio, usá Node.js 20 o posterior en la carpeta del proyecto:

```sh
node --test dabbar.test.cjs
```

Las cinco pruebas cubren respaldos, validación, separación de proyectos, vencimientos y exclusión de tareas cerradas. Consultá la [arquitectura y los límites de datos](ARQUITECTURA.md) o las [reglas para contribuir](AGENTS.md). El tablero anterior de Azure DevOps se mantiene por separado.
