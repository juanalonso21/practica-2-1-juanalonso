document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registro-form');
    const experienciaInput = document.getElementById('experiencia');
    const experienciaValor = document.getElementById('experiencia-valor');
    const tipoEntrada = document.querySelectorAll('input[name="tipo-entrada"]');
    const comprobanteInput = document.getElementById('comprobante');

    // Mostrar valor del input range
    experienciaInput.addEventListener('input', () => {
        experienciaValor.textContent = experienciaInput.value;
    });

    // Lógica condicional para el comprobante de estudiante
    tipoEntrada.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'estudiante' && radio.checked) {
                comprobanteInput.required = true;
            } else {
                comprobanteInput.required = false;
            }
        });
    });

    form.addEventListener('submit', function(event) {
        // Limpiar errores previos
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
        const errorInputs = document.querySelectorAll('.error');
        errorInputs.forEach(input => input.classList.remove('error'));

        let isValid = true;

        // 1. Confirmación de Contraseña
        const password = document.getElementById('password').value;
        const confirmarPassword = document.getElementById('confirmar-password').value;
        if (password !== confirmarPassword) {
            isValid = false;
            showError(document.getElementById('confirmar-password'), 'Las contraseñas no coinciden.');
        }

        // 2. Términos y Condiciones
        const terminos = document.getElementById('terminos');
        if (!terminos.checked) {
            isValid = false;
            showError(terminos, 'Debes aceptar los términos y condiciones.');
        }

        // 3. Lógica Condicional (ya manejada con el atributo required dinámicamente)
        if (document.querySelector('input[name="tipo-entrada"][value="estudiante"]').checked && !comprobanteInput.value) {
            isValid = false;
            showError(comprobanteInput, 'Si eres estudiante, debes subir un comprobante.');
        }

        if (!isValid) {
            event.preventDefault(); // Evitar el envío del formulario
        }
    });

    function showError(input, message) {
        input.classList.add('error');
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.textContent = message;
        input.parentNode.insertBefore(errorMessage, input.nextSibling);
    }
});
