# Tic-Tac-Toe: Human vs. Bot

A responsive browser-based Tic-Tac-Toe game where you compete against a minimax-powered bot. It includes score tracking, keyboard controls, winning-line highlights, and alternating starting players.

## Features

- Play as **X** against a bot that plays as **O**
- Unbeatable minimax AI that considers every possible future move
- Alternating starting player for each round
- Player, draw, and bot score tracking
- Highlighted winning combinations
- Mouse, touch, and keyboard controls
- Responsive layout for desktop and mobile devices

## Live Demo

<https://joshdalemonlord.github.io/Tic-Tac-Toe-Minimax-test/>

## How to Play

- Select an empty square to place **X**
- Connect three marks horizontally, vertically, or diagonally to win
- Use **Next Round** or press **R** to start another round
- Use **Reset Scores** to clear the scoreboard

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

3. Open `index.html` in a browser.

## Project Structure

```text
.
├── index.html  # Page structure and game interface
├── script.js   # Game logic, minimax AI, scores, and controls
├── style.css   # Layout, visual styling, and responsive design
└── README.md
```

## Bot Logic

The bot uses the **minimax** algorithm to evaluate all available moves. Each move is scored based on whether it leads to a bot win, a player win, or a draw. It prefers faster wins and delays losses, then randomly chooses among equally best moves.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## License

No license has been specified for this repository.
