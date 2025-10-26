
# Registro de Evento

Este proyecto es una página web con un formulario de registro para un evento tecnológico ficticio llamado "FutureDev Conference".

## Cómo ejecutar la aplicación

1.  Abre el archivo `index.html` en tu navegador web.

## Funcionalidad

El formulario de registro recopila la siguiente información del usuario:

*   **Información Personal:** Nombre completo, email, teléfono, fecha de nacimiento y perfil de LinkedIn.
*   **Detalles de la Inscripción:** Número de acompañantes, tipo de entrada (General, Estudiante, VIP) y un campo para subir un comprobante si se selecciona la entrada de estudiante.
*   **Preferencias y Talleres:** Nivel de experiencia, color de acreditación, selección de talleres y país de origen.
*   **Cuenta de Usuario:** Contraseña y confirmación de contraseña.
*   **Preguntas y Comentarios:** Un área para que el usuario deje preguntas o comentarios.

El formulario también incluye validaciones para asegurar que los datos se introducen correctamente.

### Funciones en `script.js`

Este archivo contiene el código JavaScript para la interactividad y validación del formulario.

*   Un event listener para el evento `DOMContentLoaded` que inicializa los scripts del formulario.
*   Un event listener para el `input` de `experiencia` que muestra el valor actual del `range input`.
*   Un event listener para los `radio buttons` de `tipo-entrada` que hace que el campo de `comprobante` sea obligatorio si se selecciona "Estudiante".
*   Un event listener para el evento `submit` del formulario que realiza las siguientes validaciones antes de enviar:
    *   Comprueba que la contraseña y la confirmación de la contraseña coinciden.
    *   Asegura que se han aceptado los términos y condiciones.
    *   Verifica que se ha subido un comprobante si el tipo de entrada es "Estudiante".
*   `showError(input, message)`: Una función de ayuda que muestra un mensaje de error debajo de un campo de formulario no válido y le añade una clase de error.
