"use strict";
document.addEventListener('DOMContentLoaded', () => {
    const tablero = document.getElementById('tablero');
    const nombreParticipanteInput = document.getElementById('nombre-participante');
    const reservarBtn = document.getElementById('reservar-btn');
    const numeroGanadorInput = document.getElementById('numero-ganador-input');
    const comprobarGanadorBtn = document.getElementById('comprobar-ganador-btn');
    const resultadoGanadorEl = document.getElementById('resultado-ganador');
    let numeroSeleccionado = null;
    const participantes = {};
    // Crear el tablero
    for (let i = 0; i < 100; i++) {
        const numeroEl = document.createElement('div');
        numeroEl.classList.add('numero');
        numeroEl.textContent = i.toString().padStart(2, '0');
        numeroEl.dataset.numero = i.toString();
        numeroEl.addEventListener('click', () => {
            var _a;
            if (!numeroEl.classList.contains('ocupado')) {
                if (numeroSeleccionado !== null) {
                    (_a = document.querySelector(`[data-numero="${numeroSeleccionado}"]`)) === null || _a === void 0 ? void 0 : _a.classList.remove('selected');
                }
                numeroSeleccionado = i;
                numeroEl.classList.add('selected');
            }
        });
        tablero.appendChild(numeroEl);
    }
    reservarBtn.addEventListener('click', () => {
        const nombre = nombreParticipanteInput.value.trim();
        if (nombre && numeroSeleccionado !== null) {
            participantes[numeroSeleccionado] = nombre;
            const numeroEl = document.querySelector(`[data-numero="${numeroSeleccionado}"]`);
            numeroEl.classList.add('ocupado');
            numeroEl.classList.remove('selected');
            const nombreEl = document.createElement('div');
            nombreEl.classList.add('nombre-participante');
            nombreEl.textContent = nombre;
            numeroEl.appendChild(nombreEl);
            numeroSeleccionado = null;
            nombreParticipanteInput.value = '';
        }
    });
    comprobarGanadorBtn.addEventListener('click', () => {
        const numeroGanador = parseInt(numeroGanadorInput.value, 10);
        if (!isNaN(numeroGanador) && numeroGanador >= 0 && numeroGanador <= 99) {
            const ganador = participantes[numeroGanador];
            if (ganador) {
                resultadoGanadorEl.textContent = `¡El ganador es ${ganador} con el número ${numeroGanador.toString().padStart(2, '0')}!`;
            }
            else {
                resultadoGanadorEl.textContent = `El número ${numeroGanador.toString().padStart(2, '0')} no estaba reservado.`;
            }
        }
        else {
            resultadoGanadorEl.textContent = 'Por favor, introduce un número válido (00-99).';
        }
    });
});
