# Tic-Tac-Toe: Human vs. Bot

A browser-based Tic-Tac-Toe game where a human player competes against a bot. The project includes a responsive interface, score tracking, keyboard controls, and automatic alternating starts between rounds.

## Features

- Play Tic-Tac-Toe against a bot
- Strategic bot behavior: takes winning moves and blocks player wins
- Alternating starting player for each round
- Player, draw, and bot score tracking
- Highlighted winning combination
- Mouse, touch, and keyboard controls
- Responsive layout for desktop and mobile devices

## How to Play

You play as **X** and the bot plays as **O**.

- Select an empty square to place X
- Match three marks horizontally, vertically, or diagonally to win
- Use the **Next Round** button or press **R** to start another round
- Use **Reset Scores** to clear the scoreboard

### Keyboard Controls

- **1–9**: Place X in the corresponding board square
- **R**: Start the next round

The number pad layout follows the board from left to right and top to bottom:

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
├── script.js   # Game logic, bot moves, scores, and controls
└── style.css   # Layout, visual styling, and responsive design
```

## Bot Logic

The bot checks for immediate winning moves first, then blocks the player's immediate winning move. If neither situation applies, it chooses randomly from the available squares.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## License

No license has been specified for this repository.
