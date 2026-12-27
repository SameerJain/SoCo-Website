// Add mouse lightup effect to cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
    // get box of card
        const rect = card.getBoundingClientRect();
    
    // get coordinates relative to card
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
// update
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
    });
});

// Open and close the menu on phones
const navToggle = document.querySelector('.nav-toggle');
navToggle.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', navToggle.getAttribute('aria-expanded') !== 'true');
});

// The club's Google Site shows these pages inside its own, where our menu and footer would be extra.
if (window !== window.top) {
    document.documentElement.classList.add('embedded');
    // other sites and PDFs often can't open inside a frame, so they get a new tab
    document.addEventListener('click', e => {
        const link = e.target.closest('a[href]');
        if (link && (link.host !== location.host || link.pathname.endsWith('.pdf'))) link.target = '_blank';
    });
}
