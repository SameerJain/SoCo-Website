// The club's Google Site shows these pages inside its own, where our menu and footer would be extra.
if (window !== window.top) {
    document.documentElement.classList.add('embedded');
    // other sites and PDFs often can't open inside a frame, so they get a new tab
    document.addEventListener('click', e => {
        const link = e.target.closest('a[href]');
        if (link && (link.host !== location.host || link.pathname.endsWith('.pdf'))) link.target = '_blank';
    });
}
