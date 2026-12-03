document.addEventListener('DOMContentLoaded', function() {
    const SKIP_SECONDS = 15; // величина перемотки

    const controlButtons = document.querySelectorAll('.media-controls button');

    controlButtons.forEach(function(button) {
        button.addEventListener('click', function() {
        
            const mediaElement = document.getElementById(button.dataset.media);
            if (!mediaElement) return;

            switch (button.dataset.action) {
                case 'play':
                    mediaElement.play();
                    break;

                case 'pause':
                    mediaElement.pause();
                    break;

                case 'forward':
                
                    mediaElement.currentTime = Math.min(
                        mediaElement.currentTime + SKIP_SECONDS,
                        mediaElement.duration || 0
                    );
                    break;

                case 'back':
    
                    mediaElement.currentTime = Math.max(
                        mediaElement.currentTime - SKIP_SECONDS,
                        0
                    );
                    break;
            }
        });
    });
});
