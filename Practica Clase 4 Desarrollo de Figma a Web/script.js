document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-bar input');
    const gameCards = document.querySelectorAll('.game-card');
    const descBox = document.querySelector('.game-desc p');
    const descBtn = document.querySelector('.ver-mas');
    const starsBox = document.querySelector('.stars');

    const gameInfo = {
        'God of War II': {
            desc: 'Es un videojuego de acción y aventura en tercera persona, lanzado en 2007 para la consola PlayStation 2 y desarrollado por Santa Monica Studio. Es la segunda entrega principal de la saga God of War, basada en la mitología griega.',
            stars: 5
        },
        'Halo': {
            desc: 'Halo es un shooter en primera persona desarrollado por Bungie y publicado por Microsoft. Es famoso por su multijugador y su historia épica de ciencia ficción.',
            stars: 4
        },
        'Super Mario': {
            desc: 'Super Mario es una saga de videojuegos de plataformas creada por Nintendo. El personaje principal, Mario, debe rescatar a la princesa Peach de Bowser.',
            stars: 5
        },
        'Crash Bandicoot': {
            desc: 'Crash Bandicoot es un juego de plataformas desarrollado por Naughty Dog para PlayStation. Crash debe salvar el mundo de los planes del Dr. Neo Cortex.',
            stars: 4
        },
        'Spider Man 2': {
            desc: 'Spider Man 2 es un juego de acción y aventura basado en el superhéroe de Marvel. Destaca por su sistema de balanceo y mundo abierto en Nueva York.',
            stars: 4
        },
        'Yoshi Island': {
            desc: 'Yoshi Island es un juego de plataformas de Nintendo donde Yoshi debe proteger y llevar a Baby Mario a salvo a través de coloridos niveles.',
            stars: 5
        }
    };
    const navBtns = document.querySelectorAll('.nav-btn, .play, .xbox, .nintendo');
    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const txt = btn.textContent.trim().toLowerCase();
            if (txt === 'juegos playstation') {
                window.open('https://www.playstation.com/', '_blank');
            } else if (txt === 'xbox') {
                window.open('https://www.xbox.com/', '_blank');
            } else if (txt === 'nintendo') {
                window.open('https://www.nintendo.com/', '_blank');
            }
        });
    });
    searchInput.addEventListener('input', function() {
        const query = searchInput.value.toLowerCase();
        gameCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            card.style.display = title.includes(query) ? '' : 'none';
        });
    });

    // Esto es para cuando se hace click en las tarjetas
    let selectedGame = 'God of War II';
    gameCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = card.querySelector('h3').textContent;
            selectedGame = title;
            if (gameInfo[title]) {
                descBox.textContent = gameInfo[title].desc;
                // Actualizar estrellas
                let stars = '';
                for (let i = 0; i < gameInfo[title].stars; i++) stars += '★';
                starsBox.innerHTML = stars;
            }
            // Si es God of War II, activar animación de color en el botón
            if (title === 'God of War II') {
                descBtn.classList.add('godofwar-anim');
            } else {
                descBtn.classList.remove('godofwar-anim');
            }
        });
    });

    let colorIndex = 0;
    const redColors = ['#ff3c3c', '#ff5e5e', '#ff1a1a', '#ff7b7b', '#d10000'];
    setInterval(() => {
        if (descBtn.classList.contains('godofwar-anim')) {
            descBtn.style.background = redColors[colorIndex % redColors.length];
            colorIndex++;
        } else {
            descBtn.style.background = '';
        }
    }, 500);

    descBtn.addEventListener('click', function() {
        if (selectedGame === 'God of War II') {
            window.location.href = 'MasInfo.html';
        }
    });
});
