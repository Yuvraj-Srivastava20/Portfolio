// --- 1. CONFIGURATION & SELECTORS ---
const UI = {
    overlay: document.getElementById('launch-overlay'),
    introPfp: document.querySelector('.animating-pfp'),
    anchorPfp: document.getElementById('anchor-pfp'),
    mainContent: document.querySelector('.main-container'),
    bookSection: document.getElementById("about-book"),
    pages: document.querySelectorAll(".page"),
    projectCards: document.querySelectorAll(".project-card")
};

let currentPage = 0;

// --- 2. LAUNCH SEQUENCE ---
window.onload = function() {
    setTimeout(() => {
        // Reveal main container for position calculations
        UI.mainContent.classList.remove('hidden');
        
        // Calculate destination coordinates
        const rect = UI.anchorPfp.getBoundingClientRect();
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        const scrollX = window.pageXOffset || document.documentElement.scrollLeft;

        // Execute Flight Animation
        UI.introPfp.style.zIndex = "10000";
        UI.introPfp.style.top = (rect.top + scrollY) + 'px';
        UI.introPfp.style.left = (rect.left + scrollX) + 'px';
        UI.introPfp.style.transform = 'translate(0, 0) scale(1)';

        // Fade out overlay
        UI.overlay.style.opacity = '0';
    }, 2500);

    // Cleanup after overlay fades
    UI.overlay.addEventListener('transitionend', () => {
        UI.overlay.style.display = 'none';
        UI.anchorPfp.style.opacity = '1'; 
        UI.introPfp.style.opacity = '0';   
        UI.overlay.style.pointerEvents = 'none';
    });
};

// --- 3. STORY BOOK LOGIC ---
function openBook() {
    UI.bookSection.style.display = "block";
    UI.bookSection.scrollIntoView({ behavior: "smooth" });
}

function nextPage() {
    if (currentPage < UI.pages.length) {
        UI.pages[currentPage].classList.add("flipped");
        UI.pages[currentPage].style.zIndex = currentPage;
        currentPage++;  
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        UI.pages[currentPage].classList.remove("flipped");
        UI.pages[currentPage].style.zIndex = UI.pages.length - currentPage;
    }
}

// --- 4. SCROLL ANIMATIONS (INTERSECTION OBSERVER) ---
// const scrollObserver = new IntersectionObserver(entries => {
//     entries.forEach(entry => {
//         if (entry.isIntersecting) {
//             entry.target.classList.add("show");
//         }
//     });
// }, { threshold: 0.1 });

// // Initialize project cards for observation
// UI.projectCards.forEach(card => {
//     card.classList.add("hidden");
//     scrollObserver.observe(card);
// });