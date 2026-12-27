// Draws the events in events-data.js: the next one on the home page, all of them on the events page,
// and the ones with slides or a write-up on the slides page.

const HOUR = 60 * 60 * 1000;
const STAYS_UP = 2 * HOUR; // an event still counts as upcoming for 2 hours after it starts

// shortcut: dates are read in the visitor's own time zone, which is fine for events on campus
const allEvents = EVENTS.map(event => ({ ...event, date: new Date(event.start) })).sort((a, b) => b.date - a.date);
const isUpcoming = event => event.date.getTime() + STAYS_UP > Date.now();
const upcoming = allEvents.filter(isUpcoming).reverse(); // soonest first
const past = allEvents.filter(event => !isUpcoming(event)); // newest first

// names the event's page, write-up and slides, since no two events share a day
const day = event => event.start.slice(0, 10);

const semester = date => `${date.getMonth() < 6 ? 'Spring' : 'Fall'} ${date.getFullYear()}`;

function countdown(date) {
    // count midnights, not 24 hour blocks, so tomorrow morning is never "today"
    const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / (24 * HOUR));
    return days <= 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`;
}

function calendarLink(event) {
    const stamp = date => date.toISOString().replace(/[-:]|\.\d+/g, '');
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
        action: 'TEMPLATE',
        text: `SoCo: ${event.title}`,
        location: `${event.place}, University at Buffalo`,
        dates: `${stamp(event.date)}/${stamp(new Date(event.date.getTime() + 1.5 * HOUR))}`,
    });
}

function eventCard(event) {
    const when = event.date.toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
    const page = `event.html?day=${day(event)}`;
    const links = [];
    if (event.article) links.push(`<a href="${page}#write-up">Read "${event.article}"</a>`);
    if (event.slides) links.push(`<a href="${page}#slides">See the slides</a>`, `<a href="slides/${day(event)}.pdf">Slides as a PDF</a>`);
    if (event.link) links.push(`<a href="https://buffalo.campuslabs.com/engage/event/${event.link}">See it on UBLinked</a>`);
    if (isUpcoming(event)) links.push(`<a href="${calendarLink(event)}">Add to Google Calendar</a>`);

    const card = document.createElement('article');
    card.className = 'event-card';
    card.innerHTML = `
        <div class="event-info">
            ${isUpcoming(event) ? `<div class="event-countdown">${countdown(event.date)}</div>` : ''}
            <div class="event-type">${event.type}</div>
            <div class="event-location">${event.place}</div>
        </div>
        <div class="event-details">
            <h3 class="event-title"><a href="${page}">${event.title}</a></h3>
            <p class="event-date"><time datetime="${event.start}">${when}</time></p>
            <p class="event-description">${event.text}</p>
            ${links.length ? `<p class="event-links">${links.join('')}</p>` : ''}
        </div>
        <img src="${event.image}" alt="" class="event-image" loading="lazy">`;
    // the logo stands in for a flyer that won't load
    card.querySelector('img').addEventListener('error', e => { e.target.src = 'src/SoCo_logo.png'; }, { once: true });
    return card;
}

function nothingPlanned() {
    const note = document.createElement('p');
    note.className = 'no-events';
    note.innerHTML = `No event is scheduled yet. New ones go up on
        <a href="https://www.instagram.com/ub.soco/">Instagram</a> and
        <a href="https://buffalo.campuslabs.com/engage/organization/ubsoco">UBLinked</a> first.`;
    return note;
}

function listBySemester(list, events) {
    for (const name of new Set(events.map(event => semester(event.date)))) {
        const group = document.createElement('details');
        group.open = list.children.length < 2; // the two newest semesters
        group.innerHTML = `<summary class="year-header ${name.slice(-4) % 2 ? 'year-odd' : 'year-even'}">${name}</summary>`;
        group.append(...events.filter(event => semester(event.date) === name).map(eventCard));
        list.append(group);
    }
}

// home page
const nextEvent = document.getElementById('next-event');
if (nextEvent) {
    if (upcoming.length) nextEvent.append(eventCard(upcoming[0]));
    else {
        document.getElementById('next-event-title').textContent = 'Our Last Event';
        nextEvent.append(eventCard(past[0]), nothingPlanned());
    }
}

// events page
const upcomingList = document.getElementById('upcoming-events');
if (upcomingList) {
    upcomingList.append(...(upcoming.length ? upcoming.map(eventCard) : [nothingPlanned()]));
    listBySemester(document.getElementById('past-events'), past);
}

// slides page
const ourWork = document.getElementById('our-work');
if (ourWork) listBySemester(ourWork, allEvents.filter(event => event.slides || event.article));
