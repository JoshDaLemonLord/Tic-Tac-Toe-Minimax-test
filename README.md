# Tic-Tac-Toe: Human vs. Bot

A responsive browser-based Tic-Tac-Toe game where you play as **X** against a minimax-powered bot that plays as **O**.

## Features

- Play as **X** against a bot that uses the minimax algorithm
- Alternating starting player for each round
- Player, draw, and bot score tracking
- Highlighted winning combinations
- Mouse, touch, and keyboard controls
- Responsive layout for desktop and mobile devices
- A reset button for the board and a separate reset button for scores

## Live Demo

https://joshdalemonnlord.github.io/Tic-Tac-Toe-Minimax-test/

## How to Play

- Select an empty square to place **X**.
- Connect three marks horizontally, vertically, or diagonally to win.
- Use **Next Round** or press **R** to start another round.
- Use **Reset Scores** to clear the player, draw, and bot totals.
- The starting player alternates after each round.

### Keyboard Controls

- **1–9**: Place X in the corresponding board square
- **R**: Start the next round

The number keys follow the board layout:

```text
1 | 2 | 3
---------
4 | 5 | 6
---------
7 | 8 | 9
```

## Running Locally

No build tools or dependencies are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/JoshDaLemonLord/Tic-Tac-Toe-Minimax-test.git
   ```

2. Enter the project directory:

   ```bash
   cd Tic-Tac-Toe-Minimax-test
   ```

3. Open `index.html` in your browser.

## Project Structure

```text
index.html  — Page structure and game interface
script.js   — Game logic, minimax AI, scoring, and controls
style.css   — Layout, visual styling, and responsive design
README.md   — Project documentation
```

## Bot Logic

The bot evaluates possible moves with minimax. For each move, it recursively explores future positions and scores them as follows:

- Bot win: **10 minus search depth**
- Player win: **depth minus 10**
- Draw: **0**

The bot prefers faster wins and slower losses. When multiple moves have the same best score, it randomly chooses one of them, so repeated rounds can vary without reducing the bot's optimal play.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## License

No license has been specified for this repository.
