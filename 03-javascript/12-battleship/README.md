# Battleship — The Odin Project

A classic **Battleship game** built with JavaScript, HTML, and CSS as the final project of [The Odin Project's JavaScript course](https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript).

Play against a computer opponent with smart targeting or challenge another player using the same device.

## Preview

### 1. Ship Placement & Game Setup

![Battleship Setup Preview](./preview/setup-preview.png)

### 2. Gameplay & Battle

![Battleship Gameplay Preview](./preview/battle-preview.png)


## Features

### Game Modes
- **Player vs Computer:** Play against a computer opponent.
- **Two-Player Mode:** Play with another person using the same device.
- **Pass-Device Privacy Screen:** Hides the board between turns in two-player mode.

### Ship Deployment
- Deploy the standard fleet of five ships:
  - Carrier (5 cells)
  - Battleship (4 cells)
  - Cruiser (3 cells)
  - Submarine (3 cells)
  - Destroyer (2 cells)
- Place ships horizontally or vertically.
- Rotate ship orientation using the button or the `R` key.
- Select ships from the deployment dock or drag and drop them onto the board.
- Preview valid and invalid ship placements.
- Randomize the entire fleet with one click.
- Prevent ships from going outside the board or overlapping.

### Gameplay
- Play on two 10×10 gameboards.
- Track hits, misses, and remaining ships.
- Prevent attacking the same coordinate more than once.
- Automatically detect when all enemy ships have been sunk.
- Start a new game or switch between game modes.

### Smart Computer Opponent
- Makes random attacks when no target is available.
- After hitting a ship, prioritizes adjacent squares.
- Tracks previously attacked coordinates to avoid repeated shots.
- Uses remaining unattacked coordinates when no smart target is available.

## Technologies Used

- **JavaScript (ES6+)** — Game logic, classes, modules, and DOM manipulation.
- **HTML5** — Game structure and interface.
- **CSS3** — Styling, Grid, Flexbox, and visual feedback.
- **Jest** — Unit testing.
- **Babel** — JavaScript transformation for testing.
- **npm** — Package management and test scripts.

## Project Structure

```text
12-battleship/
├── src/
│   ├── domController.js
│   ├── gameboard.js
│   ├── index.js
│   ├── player.js
│   ├── ship.js
│   └── style.css
├── tests/
│   ├── gameboard.test.js
│   ├── player.test.js
│   └── ship.test.js
├── index.html
├── babel.config.json
├── package.json
├── package-lock.json
└── .gitignore
```

## Game Architecture

The project uses separate classes and modules to keep game logic organized and independent from DOM manipulation.

| Module | Responsibility |
|---|---|
| `Ship` | Tracks ship length, hits, and sunk status. |
| `Gameboard` | Handles ship placement, attacks, misses, and fleet status. |
| `Player` | Represents human and computer players and handles computer attacks. |
| `DOMController` | Renders gameboards, ship placement, status messages, and UI interactions. |
| `index.js` | Controls game flow, turns, setup, game modes, and win conditions. |

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Noorullah814/the-odin-project.git
```

### 2. Navigate to the Project

```bash
cd the-odin-project/javascript/12-battleship
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Game

Open `index.html` through a local development server, such as the VS Code Live Server extension.

### 5. Run Tests

```bash
npm test
```

## Testing

The project uses Jest to test the core game logic.

**Test coverage includes:**

- Ship creation and hit tracking.
- Ship sinking behavior.
- Horizontal and vertical ship placement.
- Invalid and overlapping ship placement.
- Hit and miss detection.
- Prevention of repeated attacks.
- Detection of when all ships are sunk.
- Random fleet placement.
- Human and computer player creation.
- Computer attacks without repeating coordinates.
- Smart AI targeting after a successful hit.

### Test Results

```text
PASS  tests/player.test.js
PASS  tests/gameboard.test.js
PASS  tests/ship.test.js

Test Suites: 3 passed, 3 total
Tests:       18 passed, 18 total
Snapshots:   0 total
```

<badge color="success">18 tests passed</badge>

## Concepts Practiced

Through this project, I practiced:

- Object-Oriented Programming (OOP).
- JavaScript classes and constructors.
- ES6 modules and imports/exports.
- Separation of concerns.
- Factory and controller-style architecture.
- DOM manipulation and event handling.
- Array methods, Maps, and Sets.
- Game state and turn management.
- Randomization and coordinate-based logic.
- Unit testing with Jest.
- Test-driven development concepts.
- Drag-and-drop functionality.
- Basic AI targeting logic.

## Learning Outcome

This project brought together many JavaScript concepts learned throughout The Odin Project. It strengthened my understanding of object-oriented design, modular architecture, DOM manipulation, game logic, and unit testing while building a complete interactive game.

## The Odin Project

[JavaScript Course — Battleship Project](https://www.theodinproject.com/lessons/javascript-battleship)

## 👨‍💻 Author

**Noor Ullah**

- GitHub: [Noorullah814](https://github.com/Noorullah814)
- Repository: [The Odin Project](https://github.com/Noorullah814/the-odin-project)

---

**Built with JavaScript as the final project of The Odin Project's JavaScript curriculum.**