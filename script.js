let scores = { blue: 0, red: 0 }; // Estado inicial de los puntajes
let timer; // Variable para el cronómetro
let remainingTime = 0; // Tiempo restante en el cronómetro

function updateScore(team, points) {
    if (scores[team] !== undefined) {
        scores[team] += points;
        document.getElementById(`score-${team}`).textContent = scores[team];
    }
}

function incrementScore(team) {
    updateScore(team, 1);
}

function resetScore(team) {
    if (scores[team] !== undefined) {
        scores[team] = 0;
        document.getElementById(`score-${team}`).textContent = scores[team];
    }
}

function startTimer() {
    const input = document.getElementById('timer-input');
    const display = document.getElementById('timer-display');
    const timeParts = input.value.split(':'); // Dividir la entrada en minutos y segundos

    if (timeParts.length !== 2) {
        alert('Por favor, ingresa el tiempo en el formato mm:ss.');
        return;
    }

    const minutes = parseInt(timeParts[0], 10);
    const seconds = parseInt(timeParts[1], 10);

    if (isNaN(minutes) || isNaN(seconds) || minutes < 0 || seconds < 0 || seconds >= 60) {
        alert('Por favor, ingresa un tiempo válido en el formato mm:ss.');
        return;
    }

    remainingTime = minutes * 60 + seconds; // Convertir minutos y segundos a segundos totales
    display.textContent = formatTime(remainingTime);

    startInterval();
}

function startInterval() {
    const display = document.getElementById('timer-display');
    timer = setInterval(() => {
        remainingTime--;
        display.textContent = formatTime(remainingTime);

        if (remainingTime <= 0) {
            clearInterval(timer);
            alert('¡El tiempo ha terminado!');
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resumeTimer() {
    if (remainingTime > 0 && !timer) {
        startInterval();
    }
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Agregar event listeners a los botones
document.getElementById('start-button')?.addEventListener('click', startTimer);
document.getElementById('stop-button')?.addEventListener('click', stopTimer);
document.getElementById('resume-button')?.addEventListener('click', resumeTimer);

document.querySelector('.increment-blue').addEventListener('click', () => incrementScore('blue'));
document.querySelector('.reset-blue').addEventListener('click', () => resetScore('blue'));

document.querySelector('.increment-red').addEventListener('click', () => incrementScore('red'));
document.querySelector('.reset-red').addEventListener('click', () => resetScore('red'));