// Configuration des jeux
// C'est ici qu'il faudra ajouter les futurs jeux !
const games = [
    {
        id: 'mindbug',
        name: 'Mindbug',
        path: 'games/mindbug/webapp/index.html',
        logo: 'assets/mindbug.png'
    },
    {
        id: 'gotfive',
        name: 'GotFive',
        path: 'games/gotfive/webapp/index.html',
        logo: 'assets/gotfive.png'
    },
    {
        id: 'chateaucombo',
        name: 'ChateauCombo',
        path: 'games/chateau-combo/webapp/index.html',
        logo: 'assets/chateaucombo.png'
    }
];

const gamesGrid = document.getElementById('games-grid');
const gameView = document.getElementById('game-view');
const gameFrame = document.getElementById('game-frame');
const backButton = document.getElementById('back-button');
const mainContent = document.getElementById('main-content');

// Initialisation de la grille
function initLauncher() {
    games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            ${game.logo ? `<img src="${game.logo}" alt="${game.name}" class="game-logo">` : `<h2>${game.name}</h2>`}
        `;
        card.onclick = () => launchGame(game.path);
        gamesGrid.appendChild(card);
    });
}

// Lancer un jeu
function launchGame(path) {
    gameFrame.src = path;
    gameView.classList.add('active');
    backButton.style.display = 'flex';

    // On cache le contenu du launcher pour éviter les scrolls bizarres en arrière-plan
    mainContent.style.display = 'none';

    // Empêcher le scroll sur le body
    document.body.style.overflow = 'hidden';

    // AJOUT : On ajoute une entrée dans l'historique pour gérer le bouton retour du téléphone
    history.pushState({ game: path }, "", "#game");
}

// Revenir au launcher
function closeGame(updateHistory = true) {
    gameView.classList.remove('active');
    backButton.style.display = 'none';
    gameFrame.src = ''; // On vide l'iframe pour arrêter les scripts/sons du jeu

    mainContent.style.display = 'block';

    document.body.style.overflow = 'auto';

    // AJOUT : Si on ferme manuellement avec le bouton "Retour", on nettoie l'historique
    if (updateHistory && window.location.hash === "#game") {
        history.back();
    }
}

// AJOUT : Gère le bouton retour physique du téléphone ou du navigateur
window.onpopstate = function (event) {
    closeGame(false);
};

backButton.onclick = () => closeGame(true);

// Démarrage
document.addEventListener('DOMContentLoaded', initLauncher);
