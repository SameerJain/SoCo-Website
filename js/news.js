// Every story SoCo Bot has posted in our Discord. The bot adds to this file when it posts, so the site keeps up by itself.
const BOT_NEWS = 'https://raw.githubusercontent.com/SameerJain/soco-bot/bot-state/posted.json';

const feed = document.querySelector('.news-feed');
const dateOf = item => new Date(item.querySelector('.news-date').textContent);

// headlines come from other sites' feeds, so they go in as text and never as HTML
function newsItem(story) {
    const item = document.createElement('a');
    item.href = story.url;
    item.className = 'news-item';
    item.target = '_blank';
    item.rel = 'noopener';
    item.innerHTML = `
        <div class="news-meta"><div class="news-date"></div></div>
        <div class="news-content">
            <h2 class="news-title"></h2>
            <p class="news-description"></p>
        </div>
        <div class="news-arrow"><i class="fas fa-arrow-right"></i></div>`;
    item.querySelector('.news-date').textContent =
        new Date(story.posted_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    item.querySelector('.news-title').textContent = story.title;
    item.querySelector('.news-description').textContent = `${story.source}, posted by SoCo Bot`;
    return item;
}

async function addBotNews() {
    const response = await fetch(BOT_NEWS);
    if (!response.ok) throw new Error(`the bot's news file answered ${response.status}`);
    const { posted } = await response.json();

    const handPicked = [...feed.querySelectorAll('.news-item')];
    const shown = new Set(handPicked.map(item => item.href));
    const fromBot = posted.filter(story => /^https?:\/\//.test(story.url) && !shown.has(story.url)).reverse().map(newsItem);
    feed.replaceChildren(...[...fromBot, ...handPicked].sort((a, b) => dateOf(b) - dateOf(a)));
}

// news.html still has its hand-picked stories if this fails, and news-feed.html has a link to the Discord
addBotNews().catch(error => console.error('Could not load the bot news:', error));
