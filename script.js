// Game data
const games = [
    {
        id: 'starlight',
        name: 'Starlight',
        description: 'Embark on a cosmic journey through the stars with dazzling visuals and exciting bonus features. This space-themed slot offers stellar rewards and galactic adventures.',
        emoji: '⭐',
        gameUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?lang=en&cur=EUR&gameSymbol=vs20starlight&jurisdiction=99',
        category: 'Slots',
        features: ['Free Spins', 'Wild Symbols', 'Scatter Pays', 'Cosmic Theme']
    },
    {
        id: 'floating-dragon',
        name: 'Floating Dragon',
        description: 'Soar with mystical dragons in this enchanting slot adventure. Featuring magical creatures and ancient treasures waiting to be discovered.',
        emoji: '🐉',
        gameUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?lang=en&cur=EUR&gameSymbol=vs10floatdrg&jurisdiction=99',
        category: 'Slots',
        features: ['Dragon Wilds', 'Multipliers', 'Free Games', 'Asian Theme']
    },
    {
        id: 'beach-party',
        name: 'Beach Party',
        description: 'Join the ultimate beach celebration with tropical vibes and summer fun. Dive into this vibrant party atmosphere with exciting bonus rounds.',
        emoji: '🏖️',
        gameUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?jurisdiction=99&lang=en&cur=EUR&gameSymbol=vs20bchprty',
        category: 'Slots',
        features: ['Beach Theme', 'Party Bonus', 'Summer Vibes', 'Tropical Rewards']
    },
    {
        id: 'wild-tut',
        name: 'Wild Tut',
        description: 'Explore the mysteries of ancient Egypt with Pharaoh Tut. Uncover hidden treasures and experience the power of the pyramids.',
        emoji: '🏺',
        gameUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?lang=en&cur=EUR&gameSymbol=vs10wildtut&jurisdiction=99',
        category: 'Slots',
        features: ['Egyptian Theme', 'Wild Features', 'Ancient Treasures', 'Pharaoh Bonus']
    }
];

// DOM Elements
const ageVerificationModal = document.getElementById('ageVerificationModal');
const verifyAgeBtn = document.getElementById('verifyAge');
const rejectAgeBtn = document.getElementById('rejectAge');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const gamesGrid = document.getElementById('gamesGrid');
const gameModal = document.getElementById('gameModal');
const gameModalTitle = document.getElementById('gameModalTitle');
const gameFrame = document.getElementById('gameFrame');
const closeGameModalBtn = document.getElementById('closeGameModal');
const loadingGameName = document.getElementById('loadingGameName');

// Age Verification
function checkAgeVerification() {
    const isVerified = localStorage.getItem('galactic-quest-verified');
    if (isVerified === 'true') {
        ageVerificationModal.style.display = 'none';
    } else {
        ageVerificationModal.style.display = 'flex';
    }
}

function handleAgeVerification() {
    localStorage.setItem('galactic-quest-verified', 'true');
    ageVerificationModal.style.display = 'none';
}

function handleAgeRejection() {
    window.location.href = 'https://www.google.com';
}

// Mobile Menu
function toggleMobileMenu() {
    mobileMenuBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
}

// Game Functions
function createGameCard(game) {
    const gameCard = document.createElement('div');
    gameCard.className = 'game-card';
    
    gameCard.innerHTML = `
        <div class="game-thumbnail">
            <div class="game-emoji">${game.emoji}</div>
            <div class="game-category">${game.category}</div>
            <div class="play-overlay">
                <button class="play-btn-overlay" onclick="openGame('${game.id}')">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5,3 19,12 5,21"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="game-content">
            <h3 class="game-title">${game.name}</h3>
            <p class="game-description">${game.description}</p>
            <div class="game-features">
                ${game.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <button class="play-btn" onclick="openGame('${game.id}')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21"/>
                </svg>
                Play Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>
                </svg>
            </button>
            <p class="demo-notice">Demo Mode • No Real Money</p>
        </div>
    `;
    
    return gameCard;
}


function renderGames() {
    gamesGrid.innerHTML = '';
    games.forEach(game => {
        const gameCard = createGameCard(game);
        gamesGrid.appendChild(gameCard);
    });
}

function openGame(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    gameModalTitle.textContent = game.name;
    loadingGameName.textContent = game.name;
    gameFrame.src = game.gameUrl;
    gameModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Hide loading overlay after iframe loads
    gameFrame.onload = function() {
        setTimeout(() => {
            const loadingOverlay = document.querySelector('.game-loading');
            if (loadingOverlay) {
                loadingOverlay.style.display = 'none';
            }
        }, 1000);
    };
}

function closeGame() {
    gameModal.classList.remove('active');
    gameFrame.src = '';
    document.body.style.overflow = 'auto';
    
    // Reset loading overlay
    const loadingOverlay = document.querySelector('.game-loading');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
    }
}

// Smooth Scrolling for Navigation Links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (mobileNav.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// Keyboard Event Handlers
function handleKeyboardEvents() {
    document.addEventListener('keydown', function(e) {
        // Close game modal with ESC key
        if (e.key === 'Escape' && gameModal.classList.contains('active')) {
            closeGame();
        }
        
        // Close mobile menu with ESC key
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
}

// Click Outside to Close Mobile Menu
function setupClickOutside() {
    document.addEventListener('click', function(e) {
        if (mobileNav.classList.contains('active') && 
            !mobileNav.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            toggleMobileMenu();
        }
    });
}

// Initialize App
function initApp() {
    // Check age verification on load
    checkAgeVerification();
    
    // Render games
    renderGames();
    
    // Setup event listeners
    verifyAgeBtn.addEventListener('click', handleAgeVerification);
    rejectAgeBtn.addEventListener('click', handleAgeRejection);
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    closeGameModalBtn.addEventListener('click', closeGame);
    
    // Setup smooth scrolling
    setupSmoothScrolling();
    
    // Setup keyboard events
    handleKeyboardEvents();
    
    // Setup click outside
    setupClickOutside();
    
    // Close game modal when clicking outside
    gameModal.addEventListener('click', function(e) {
        if (e.target === gameModal) {
            closeGame();
        }
    });
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Global functions for onclick handlers
window.openGame = openGame;