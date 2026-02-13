document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('open-btn');
    const intro = document.getElementById('intro-container');
    const videoContainer = document.getElementById('video-container');
    const video = document.getElementById('main-video');
    const music = document.getElementById('bg-music');

    btn.addEventListener('click', () => {
        // 1. Iniciar música (Volumen bajo para que no asuste)
        if(music) {
            music.volume = 0.5; 
            music.play().catch(error => console.log("Error al reproducir música:", error));
        }

        // 2. Ocultar botón inicial
        intro.style.opacity = '0';
        setTimeout(() => {
            intro.style.display = 'none';
        }, 1000);

        // 3. Lanzar lluvia de rosas
        createRoses();

        // 4. PREPARAR EL VIDEO Y DETENER MÚSICA
        // Esperamos 3.5 segundos (tiempo para ver las rosas)
        setTimeout(() => {
            // A) DETENER MÚSICA DE FONDO SUAVEMENTE
            fadeOutMusic(music);

            // B) MOSTRAR VIDEO
            videoContainer.classList.add('show');
            videoContainer.style.display = 'block';
            
            // Pequeño retraso para la animación de entrada del video
            setTimeout(() => {
                videoContainer.style.opacity = '1';
                videoContainer.style.transform = 'scale(1)';
                
                // C) REPRODUCIR VIDEO
                video.play().catch(e => console.log("Autoplay bloqueado"));
            }, 500);
            
        }, 3500); // Tiempo de espera antes de mostrar el video
    });

    // --- FUNCIÓN PARA BAJAR VOLUMEN Y PARAR MÚSICA ---
    function fadeOutMusic(audioElement) {
        // Si no hay música o ya está pausada, no hacemos nada
        if (!audioElement || audioElement.paused) return;

        // Bajamos el volumen gradualmente cada 100ms
        let fadeAudio = setInterval(function () {
            // Solo bajamos si el volumen es mayor a 0.05
            if (audioElement.volume > 0.05) {
                audioElement.volume -= 0.05;
            } else {
                // Cuando el volumen es casi 0, pausamos y limpiamos el intervalo
                audioElement.volume = 0;
                audioElement.pause();
                clearInterval(fadeAudio);
            }
        }, 100); // Velocidad del desvanecimiento
    }

    // --- FUNCIÓN DE LAS ROSAS ---
    function createRoses() {
        const roseEmojis = ['🌹', '🌸', '💐', '🌺', '❤️'];
        const container = document.body;

        for (let i = 0; i < 40; i++) {
            const rose = document.createElement('div');
            rose.innerText = roseEmojis[Math.floor(Math.random() * roseEmojis.length)];
            rose.classList.add('rose');
            rose.style.left = Math.random() * 100 + 'vw';
            rose.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
            rose.style.animationDuration = (Math.random() * 3 + 3) + 's';
            rose.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(rose);
            setTimeout(() => { rose.remove(); }, 6000);
        }
    }
});