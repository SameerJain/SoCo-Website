// Draws one event's page: its card, our write-up and its slides.
// The slides are PDF copies, so people can look through them but can't change the originals.
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/legacy/build/';

const eventPage = document.getElementById('event-page');
const shown = allEvents.find(event => day(event) === new URLSearchParams(location.search).get('day'));

function addSection(id, title, html) {
    const section = document.createElement('section');
    section.id = id;
    section.innerHTML = `<h2 class="section-title">${title}</h2>${html}`;
    eventPage.append(section);
    // the browser looked for the linked section before it was here
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
    return section;
}

async function showWriteUp() {
    const response = await fetch(`write-ups/${day(shown)}.html`);
    const label = '<p class="note">A short summary, written in December 2026 from our slides and notes.</p>';
    addSection('write-up', shown.article, response.ok ? label + await response.text() : '<p>The write-up didn\'t load. Try again in a minute.</p>');
}

async function drawSlide(slide, pdf, number) {
    const page = await pdf.getPage(number);
    const scale = slide.clientWidth * devicePixelRatio / page.getViewport({ scale: 1 }).width;
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    slide.append(canvas);
    // a canvas is only a picture, so screen readers get the slide's words
    const { items } = await page.getTextContent();
    slide.setAttribute('aria-label', `Slide ${number}: ${items.map(item => item.str).join(' ')}`);
    await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
}

async function showSlides() {
    const file = `slides/${day(shown)}.pdf`;
    const list = document.createElement('div');
    list.className = 'slide-list';
    addSection('slides', 'Slides', `<p><a href="${file}">Open the slides as a PDF</a></p>`).append(list);

    const pdfjs = await import(`${PDFJS}pdf.min.mjs`);
    pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS}pdf.worker.min.mjs`;
    // some decks are 6 MB, so only the slides on screen are downloaded and drawn
    const pdf = await pdfjs.getDocument({ url: file, disableAutoFetch: true, disableStream: true }).promise;
    const { width, height } = (await pdf.getPage(1)).getViewport({ scale: 1 });
    const onScreen = new IntersectionObserver(entries => {
        for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            onScreen.unobserve(target);
            drawSlide(target, pdf, [...list.children].indexOf(target) + 1).catch(console.error);
        }
    }, { rootMargin: '50%' });
    for (let number = 1; number <= pdf.numPages; number++) {
        const slide = document.createElement('a');
        slide.href = `${file}#page=${number}`;
        slide.style.aspectRatio = `${width} / ${height}`;
        slide.setAttribute('aria-label', `Slide ${number}`);
        list.append(slide);
        onScreen.observe(slide);
    }
}

async function showEvent() {
    const title = document.querySelector('h1');
    if (!shown) {
        title.textContent = 'We couldn\'t find that event';
        return;
    }
    title.textContent = shown.title;
    document.title = `${shown.title} - UB Society and Computing Club`;
    const card = eventCard(shown);
    card.querySelector('.event-title').remove(); // the page's heading already says it
    eventPage.append(card);
    if (shown.article) await showWriteUp();
    if (shown.slides) await showSlides(); // if they can't be drawn, the PDF link is still there
}

showEvent().catch(console.error);
