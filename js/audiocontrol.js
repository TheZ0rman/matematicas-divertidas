// Al inicio del archivo, después de los imports
document.addEventListener("DOMContentLoaded", function() {
    // Inicializa el control de audio
    AudioControl.init();
    
    // Configura el botón de mute de la pantalla de configuración
    const muteButton = document.getElementById("mute-button");
    
    if (muteButton) {
        // Sincroniza el estado inicial
        updateMuteButton();
        
        muteButton.addEventListener("click", function() {
            AudioControl.toggleMute();
            updateMuteButton();
            // Actualiza el icono del botón en el header si existe
            const headerMuteBtn = document.querySelector('.user-header .mute-btn');
            if (headerMuteBtn) {
                headerMuteBtn.innerHTML = AudioControl.isMuted() ? '🔇' : '🔈';
                headerMuteBtn.classList.toggle('muted', AudioControl.isMuted());
            }
        });
    }
    
    // Función para actualizar la apariencia del botón
    function updateMuteButton() {
        if (!muteButton) return;
        
        const isMuted = AudioControl.isMuted();
        const icon = muteButton.querySelector('.sound-icon');
        const text = muteButton.querySelector('.sound-text');
        
        if (isMuted) {
            icon.textContent = '🔇';
            text.textContent = 'Silenciado';
            muteButton.classList.add('muted');
        } else {
            icon.textContent = '🔊';
            text.textContent = 'Activados';
            muteButton.classList.remove('muted');
        }
    }
    
    // ... resto de tu código existente ...
});