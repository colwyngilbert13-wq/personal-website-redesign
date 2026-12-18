# Colwyn Gilbert – Personal Website

A personal website about me, Colwyn Gilbert, a student at TAMCC. It has an about section, a skills table, a picture gallery and contact details.

**Live site:** _add your GitHub Pages URL here_

## Summary of the redesign
- Rebuilt the page with semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- Moved the CSS into a `css/` folder and added comments
- Made the layout responsive (mobile, tablet, desktop)
- Added local images plus one externally hosted image, with alt text
- Added a profile section and a cleaner navigation bar

## Technologies used
HTML5, CSS3 (Flexbox, CSS Grid, media queries), Git and GitHub

## Directory structure
```
personal-website/
├── index.html
├── README.md
├── css/
│   └── style.css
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
_Write your own 150–250 word reflection here: the improvements you made, the challenges you faced, and what you learned about branches and Pull Requests._
