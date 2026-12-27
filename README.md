# UB Society and Computing Club Website

A modern informational website for the University at Buffalo Society and Computing Club (UB SoCo), designed to increase visibility and awareness.

<div align="center">
  <h3>Homepage</h3>
  <img src="src/read_me_src/main_site.jpg" alt="SoCo Homepage" width="800"/>
  
  <h3>Events Page</h3>
  <img src="src/read_me_src/events_page.jpg" alt="Events Page" width="800"/>
  
  <h3>Our Team Page</h3>
  <img src="src/read_me_src/out_team.jpg" alt="Team Page" width="800"/>
</div>

## Project Structure

```
├── index.html              # Homepage
├── events.html             # Events listing page
├── event.html              # One event's page: details, write-up and slides
├── slides.html             # Every event with slides or a write-up
├── team.html               # Team members page
├── news.html               # Tech news page
├── news-feed.html          # The same stories with no menu, shown inside the club's Google Site
├── news.json               # The stories we picked ourselves
├── slides/                 # PDF copies of our slides, named by event date
├── write-ups/              # Our articles, named by event date
├── styles/                 # CSS files organized by component
│   ├── reset.css           # CSS reset and variables
│   ├── navbar.css          # Navigation styling
│   ├── layout.css          # Layout structure
│   ├── components.css      # Reusable UI components
│   ├── events.css          # Events page specific styles
│   ├── event.css           # One event's page: the write-up and slides
│   ├── team.css            # Team page specific styles
│   └── news.css            # News page specific styles
├── src/                    # Assets
│   ├── SoCo_logo.png       # Club logo
│   ├── favicon.ico         # Site favicon
│   ├── events_src/         # Event images
│   ├── flyers/             # Smaller copies of the flyers shown on the home page
│   └── news_src/           # News article thumbnails
└── js/
    ├── events-data.js      # Every event, newest first
    ├── events.js           # Draws the events, the next event and the countdown
    ├── event.js            # Draws one event's page
    ├── news.js             # Draws our stories and the ones SoCo Bot posted in Discord
    └── main.js             # How pages look inside the Google Site
```

## Updating the site

- **Events:** add a block to the top of `js/events-data.js`. The home page, the countdown and the semester lists update from the date.
- **Slides:** save a PDF as `slides/<event date>.pdf`, like `slides/2026-11-05.pdf`, and add `slides: true` to the event. Use a PDF and not a Google Slides link, so nobody can edit it. Take out sign-up and attendance codes first.
- **Write-ups:** save the article as `write-ups/<event date>.html` and add `article: "Its title"` to the event. It's only the article's own HTML, so copy an old one.
- **News:** stories that [SoCo Bot](https://github.com/SameerJain/soco-bot) posts in Discord show up by themselves. To add one of our own, copy a block in `news.json`. The bot posts it in Discord too if it's from the last 30 days. `summary` is the text shown under the headline.
- **Google Site:** it shows `events.html`, `slides.html` and `news-feed.html` from this site, so it updates by itself. Don't rename or delete those files.
- **Flyers on the home page:** each `<div class="flyers">` in `index.html` is one row. To swap a flyer, save it in `src/flyers/`, change its line, and set `--ratio` to its width divided by its height.
- **Look:** it comes from our flyers: black, the pink and cyan at the top of `styles/reset.css`, heavy Archivo type, and flat blocks with no rounded corners, gradients or glow. On pink or cyan, text is black.
- **Menu and footer:** they are copied into all six pages, so change each one.
- **Trying it on your computer:** opening a file by double-clicking won't load the news or write-ups. Run `python -m http.server` in this folder and go to http://localhost:8000.

## CSS Structure

- **reset.css**: CSS reset, base styles, and the variables for the colors, font and spacing
- **navbar.css**: Navigation bar styling and responsive adjustments
- **layout.css**: Main layout containers and structure
- **components.css**: Page headings, buttons, and the pink and cyan blocks
- **Page-specific CSS**: Separate files for specialized page layouts

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS features including:
  - CSS Grid & Flexbox
  - Custom properties (variables)
  - Media queries
- **JavaScript**: For interactive elements
- **Font Awesome**: For icons

## Local Development

To work with this project locally:
```
git clone https://github.com/SameerJain/soco-website.git
```

## Credits

- Design & Development: Sameer Jain
- Logo and Branding: UB SoCo
