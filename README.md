# Colwyn Gilbert – Personal Website

A personal website about me, Colwyn Gilbert, a student at TAMCC. It has an about section, a skills table, a picture gallery and contact details.

**Live site:** _add your GitHub Pages URL here_

## JavaScript enhancements
I added five JavaScript features in `js/script.js`, linked with `<script src="js/script.js" defer></script>`:

1. **Time-based welcome message:** greets the visitor with good morning, afternoon or evening using their local time, by changing the text of the hero paragraph.
2. **Dark / light mode toggle:** a button in the header switches the theme by toggling a `dark-mode` class on the body, and remembers the choice with `localStorage`.
3. **Live digital clock and date:** shows the current date and time in the header, refreshed every second with `setInterval`.
4. **Add skills to the table:** a form in the Portfolio section reads the typed skill and selected level, checks that the skill is not empty, then creates a new table row with the DOM.
5. **Back-to-top button:** a floating button that appears after scrolling down 300px and scrolls smoothly to the top when clicked.

## Summary of the redesign
- Rebuilt the page with semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- Moved the CSS into a `css/` folder and added comments
- Made the layout responsive (mobile, tablet, desktop)
- Added local images plus one externally hosted image, with alt text
- Added a profile section and a cleaner navigation bar

## Technologies used
HTML5, CSS3, JavaScript (DOM, events), Git and GitHub. CSS uses (Flexbox, CSS Grid, media queries)

## Directory structure
```
personal-website/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.svg
    ├── music.svg
    └── gaming.svg
```

## How to view the website
Open `index.html` in a browser, or visit the GitHub Pages link above.

## Responsive design approach
The CSS is mobile-first. The base styles suit phones (single column, wrapping navigation). A media query at 600px switches the gallery to two columns for tablets, and one at 900px puts the header and hero in a row and the gallery in three columns for desktops. Images use `max-width: 100%` so they scale, and the table scrolls sideways inside its wrapper if it gets too narrow.

## Image credits
- Local images (`images/*.svg`): simple graphics I made for this site
- Online image: photo from [Lorem Picsum](https://picsum.photos/) (photo ID 1, sourced from Unsplash; photographer credit is listed at https://picsum.photos/id/1/info)

## Reflection
_Write your own 150–250 word reflection here: the JavaScript features you implemented, challenges you met, what you learned about JavaScript and DOM manipulation, and your experience with Git branches and Pull Requests._
