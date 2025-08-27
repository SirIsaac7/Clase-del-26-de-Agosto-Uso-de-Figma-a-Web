document.addEventListener('DOMContentLoaded', function() {
    const inicioBtn = document.querySelector('nav .nav-btn');
    if (inicioBtn) {
        inicioBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
});
