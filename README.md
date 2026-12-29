# dailyquestion

The city at night, from close to. Every so often a light comes on in a window —
click it before it goes out and there is a fun fact inside, to read or copy.
The hoarding on the roof is The Daily Mini, a five-by-five crossword that is
new every day and keeps your streak; the sign down the front of a tower is the
arcade, where the other games are. Under the date, a little departures board
turns over today's facts about vehicles.

Plain static files, served from the repo root (GitHub Pages).

| File | What it is |
| --- | --- |
| `index.html`, `home.css` | The home page and what is laid over the city: the date, the two signs, the fact card, the arcade |
| `city.js` | Puts it all together: the frame loop, the lights going on and off, the card and the arcade |
| `skyline.js` | The towers, the skyline behind them and the sky: how they are laid out and drawn |
| `app.js`, `deck.js`, `data.js` | Today's facts, dealt by date |
| `crossword.html`, `crossword.css`, `crossword.js` | The Daily Mini: the grid, the clues, the clock, check and reveal, the week's puzzles, and the streak |
| `crossword-data.js` | Its puzzles: 372 grids and a clue or two for every answer in them |
| `departures.html`, `departures.css`, `departures.js` | Departures: a split-flap station board with five facts about vehicles a day, each opening into a ticket to read or copy, and an Arrivals board of the last six days' |
| `vehicles.js` | Its facts: 103 of them, all about vehicles — mostly planes and trains, some ships, and cars only now and then — and how each day's board is dealt |
| `boat.js`, `boat.css` | Adrift, the leaking-rowboat game, laid over the home page |
| `sun.*`, `orbit.*`, `park.*`, `cave.*` | The other games, each a page of its own |
| `krillion.html`, `krillion.css`, `krillion.js` | Krillion: a link out to the daily game at [krillion.io](https://krillion.io/), and a card to put your score on |

## The crossword's streak

A day counts toward the streak when that day's puzzle is solved on that day
with nothing revealed (checking is free). Miss a day and the run ends, but it
isn't forgotten: the record card keeps the longest streak and the length and
end date of the last one. It is all in `localStorage`, under `daily.cross.v1`.

## The departures

Every day's board has five facts: two by air, two by rail, and one by sea or
road. Each pool is dealt as a deck (`deck.js`), so a fact only comes back once
its whole pool has gone by, and because road is the smaller share of the last
pool, a car only turns up every few days. Which of today's have been read
("boarded") is kept in `localStorage` under `daily.transit.read`.

## Krillion

Krillion itself is on its own site, so its arcade cabinet opens a page of ours
with a link out to it and a score card. The score is typed in by hand (0 to
700, the game's seven prompts at up to 100 each). A pasted line works too: the
number before "pts" is taken, and a puzzle number like #167 is skipped. One
score a day; today's can be updated or cleared. The card shows the deepest
dive, the days logged, the average and the last seven days. It is all in `localStorage`, under `daily.krillion.v1`.
