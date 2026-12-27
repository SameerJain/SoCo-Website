// The stories in news.json, which we pick ourselves, and every story SoCo Bot has posted in our Discord.
// The bot adds to its own file when it posts, so this page and the Google Site keep up by themselves.
const HAND_PICKED = 'news.json';
const BOT_NEWS = 'https://raw.githubusercontent.com/SameerJain/soco-bot/bot-state/posted.json';
const LOGO = 'src/SoCo_logo.png';

// headlines come from other sites' feeds, so they go in as text and never as HTML
function newsItem(story) {
    const item = document.createElement('a');
    item.href = story.url;
    item.className = 'news-item';
    item.target = '_blank';
    item.rel = 'noopener';
    item.innerHTML = `
        <div class="news-meta">
            <div class="news-date"></div>
            <div class="news-preview">
                <img alt="" class="article-preview-image" loading="lazy" referrerpolicy="no-referrer">
            </div>
        </div>
        <div class="news-content">
            <h2 class="news-title"></h2>
            <p class="news-description"></p>
            <p class="news-source"></p>
        </div>
        <div class="news-arrow"><i class="fas fa-arrow-right"></i></div>`;
    item.querySelector('.news-date').textContent =
        story.when.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    item.querySelector('.news-title').textContent = story.title;
    item.querySelector('.news-description').textContent = story.summary ?? '';
    item.querySelector('.news-source').textContent = story.source;
    // the logo stands in for a picture that's missing or won't load
    const picture = item.querySelector('img');
    picture.addEventListener('error', () => { picture.src = LOGO; }, { once: true });
    picture.src = story.image || LOGO;
    return item;
}

async function load(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return response.json();
}

async function handPicked() {
    // noon, so the date can't slip to the day before in our time zone
    return (await load(HAND_PICKED)).map(story => ({ ...story, when: new Date(`${story.date}T12:00`) }));
}

async function fromBot() {
    return (await load(BOT_NEWS)).posted
        .map(story => ({ ...story, source: `${story.source}, posted by SoCo Bot`, when: new Date(story.posted_at) }));
}

async function showNews() {
    // one list still shows if the other won't load
    const lists = await Promise.allSettled([handPicked(), fromBot()]);
    lists.filter(list => list.reason).forEach(list => console.error('Could not load some of the news:', list.reason));

    const stories = new Map(); // by address, so a story we picked that the bot also posted shows once, as ours
    for (const story of lists.flatMap(list => list.value ?? [])) {
        if (/^https?:\/\//.test(story.url) && !stories.has(story.url)) stories.set(story.url, story);
    }
    // with nothing to show, the page keeps its link to the Discord
    if (stories.size) {
        document.querySelector('.news-feed').replaceChildren(...[...stories.values()].sort((a, b) => b.when - a.when).map(newsItem));
    }
}

showNews();
