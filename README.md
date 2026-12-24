# G16-WEB
# Maison Bordeaux

Maison Bordeaux is the website of a fictional bar and eatery in Prishtina. Group 16 made it for the course "Programimi në ueb nga ana e klientit" at the University of Prishtina.

The repository has 2 projects:

- The main website, in the root folder, uses HTML, CSS, JavaScript, and jQuery.
- The React project, in the `react` folder, rebuilds the menu page with React and React Bootstrap.

## Run the main website

1. Open a terminal in the root folder.
2. Run `python3 -m http.server 5500`.
3. Open http://localhost:5500 in a browser.

You can also use the Live Server extension of Visual Studio Code.

## Run the React project

You need Node.js 20.19 or 22.12, or a later version.

1. Run `cd react`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the address that the terminal shows.

## Pages

| Page | File | Main functions |
| --- | --- | --- |
| Home | `index.html` | Background videos, live countdown to the opening hours, plate of the day |
| Menu | `menu.html` | Category filter, search, selection with a total price |
| Reservation | `reservation.html` | Form validation, free times for each date, opening hours |
| Gallery | `gallery.html` | Photo filter, photo viewer with keyboard control |
| About | `about.html` | Story, values, questions and answers |

## Structure

```text
css/       style.css has the shared styles. Each page also has its own file.
js/        main.js has the shared code. Each page also has its own file.
images/    Photos of the dishes and the restaurant
videos/    Background videos of the home page
react/     The React project
```

## Where to find each requirement

| Requirement | Location |
| --- | --- |
| Semantic HTML, SEO, accessibility | All HTML files |
| Form | `reservation.html` |
| Tables | `menu.html`, `reservation.html` |
| Grid, Flexbox, responsive design | All CSS files |
| Transitions, transforms, keyframes | `css/style.css`, `css/menu.css` |
| `:nth-child` | `css/gallery.css`, `css/home.css`, `css/menu.css` |
| Form validation, dates, strings, `setTimeout` | `js/reservation.js`, `js/home.js` |
| `map`, `filter`, `reduce` | `js/menu.js` |
| jQuery | `js/gallery.js`, `js/about.js`, `js/main.js` |
| React components, props, state | `react/src` |

The reservation form does not send data. The project has no server, so a timer simulates the request.

## Work process

1. Take a task from the Kanban board.
2. Create a branch from `main`, for example `feature/menu-page`.
3. Open a pull request.
4. The project lead reviews and merges the pull request.

## Credits

- Photos: [Unsplash](https://unsplash.com), Unsplash License
- Videos: [red wine](https://mixkit.co/free-stock-video/a-mesmerizing-stream-of-red-wine-falling-into-a-elegant-52407/) and [bartender](https://mixkit.co/free-stock-video/barmaid-preparing-a-cocktail-in-the-bar-4295/) from Mixkit, Mixkit Stock Video Free License
- Design inspiration: [The Nocturne](https://dribbble.com/shots/27077122-Restaurant-Website-Design-The-Nocturne) by Phenomenon Studio
- Fonts: Italiana and Figtree from Google Fonts