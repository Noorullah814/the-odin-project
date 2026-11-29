import Ship from "./ship.js";
import Player from "./player.js";
import DOMController, { FLEET_BLUEPRINT } from "./domController.js";

const ui = new DOMController();

let gameMode = "cpu"; // "cpu" | "pvp"
let phase = "setup"; // "setup" | "battle" | "gameover"
let setupPlayerIndex = 1; // 1 or 2 (used in PvP setup)
let currentTurn = 1; // 1 or 2

let player1 = null;
let player2 = null;

let orientation = "horizontal";
let selectedShipIndex = 0;
let deployedIndices = new Set();

function getSetupPlayer() {
  return setupPlayerIndex === 1 ? player1 : player2;
}

function getNextUndeployedIndex() {
  for (let i = 0; i < FLEET_BLUEPRINT.length; i++) {
    if (!deployedIndices.has(i)) return i;
  }
  return -1;
}

function initGame(mode = gameMode) {
  gameMode = mode;
  phase = "setup";
  setupPlayerIndex = 1;
  currentTurn = 1;
  orientation = "horizontal";
  selectedShipIndex = 0;
  deployedIndices = new Set();

  player1 = new Player("real");
  player2 = new Player(gameMode === "cpu" ? "computer" : "real");

  if (gameMode === "cpu") {
    player2.gameboard.placeFleetRandomly();
    ui.setBoardTitles("Your Fleet", "Enemy Waters");
    ui.setStatus("Player 1: Deploy your fleet to begin battle.");
  } else {
    ui.setBoardTitles("Player 1 Fleet", "Player 2 Fleet");
    ui.setStatus("Player 1: Deploy your fleet (Player 2, look away!).");
  }

  ui.updateOrientationLabel(orientation);
  ui.toggleSetupPanel(true);
  ui.setStartEnabled(false);
  renderSetupState();
}

function renderSetupState() {
  const activeSetupPlayer = getSetupPlayer();

  ui.renderShipDock(
    deployedIndices,
    selectedShipIndex,
    (index) => {
      selectedShipIndex = index;
      renderSetupState();
    },
    (index) => {
      selectedShipIndex = index;
    }
  );

  const handlePlaceAt = (coord) => {
    if (selectedShipIndex === -1) return;
    const spec = FLEET_BLUEPRINT[selectedShipIndex];
    const ship = new Ship(spec.length);
    const placed = activeSetupPlayer.gameboard.placeShip(ship, coord, orientation);

    if (placed) {
      deployedIndices.add(selectedShipIndex);
      selectedShipIndex = getNextUndeployedIndex();
      ui.setStartEnabled(deployedIndices.size === FLEET_BLUEPRINT.length);
      renderSetupState();
    }
  };

  const handleHover = (coord) => {
    if (selectedShipIndex === -1) return;
    const spec = FLEET_BLUEPRINT[selectedShipIndex];
    const targetBoardEl = setupPlayerIndex === 1 ? ui.p1BoardEl : ui.p2BoardEl;
    ui.highlightPlacementPreview(
      targetBoardEl,
      activeSetupPlayer.gameboard,
      coord,
      spec.length,
      orientation
    );
  };

  const handleLeave = () => {
    const targetBoardEl = setupPlayerIndex === 1 ? ui.p1BoardEl : ui.p2BoardEl;
    ui.clearPlacementPreview(targetBoardEl);
  };

  ui.renderBoard(ui.p1BoardEl, player1.gameboard, {
    revealShips: setupPlayerIndex === 1,
    placementMode: setupPlayerIndex === 1,
    onCellClick: setupPlayerIndex === 1 ? handlePlaceAt : null,
    onCellHover: setupPlayerIndex === 1 ? handleHover : null,
    onCellLeave: setupPlayerIndex === 1 ? handleLeave : null,
    onCellDrop: setupPlayerIndex === 1 ? handlePlaceAt : null,
  });

  ui.renderBoard(ui.p2BoardEl, player2.gameboard, {
    revealShips: setupPlayerIndex === 2,
    placementMode: setupPlayerIndex === 2,
    onCellClick: setupPlayerIndex === 2 ? handlePlaceAt : null,
    onCellHover: setupPlayerIndex === 2 ? handleHover : null,
    onCellLeave: setupPlayerIndex === 2 ? handleLeave : null,
    onCellDrop: setupPlayerIndex === 2 ? handlePlaceAt : null,
  });

  ui.updateFleetCounters(player1.gameboard, player2.gameboard);
}

function handleRandomizeSetup() {
  const activeSetupPlayer = getSetupPlayer();
  activeSetupPlayer.gameboard.placeFleetRandomly();
  deployedIndices = new Set(FLEET_BLUEPRINT.map((_, idx) => idx));
  selectedShipIndex = -1;
  ui.setStartEnabled(true);
  renderSetupState();
}

function handleStartBattle() {
  if (gameMode === "pvp" && setupPlayerIndex === 1) {
    setupPlayerIndex = 2;
    deployedIndices = new Set();
    selectedShipIndex = 0;
    ui.setStartEnabled(false);

    ui.showPassScreen(
      "Pass Device to Player 2",
      "Player 1's fleet is locked in. Player 2, deploy your ships next.",
      () => {
        ui.setStatus("Player 2: Deploy your fleet.");
        renderSetupState();
      }
    );
    return;
  }

  phase = "battle";
  currentTurn = 1;
  ui.toggleSetupPanel(false);

  if (gameMode === "pvp") {
    ui.showPassScreen(
      "Pass Device to Player 1",
      "Both fleets are deployed! Player 1 takes the opening shot.",
      () => {
        ui.setStatus("Player 1's Turn — Fire on Player 2's waters!");
        renderBattleState();
      }
    );
  } else {
    ui.setStatus("Battle Stations! Click Enemy Waters to fire.");
    renderBattleState();
  }
}

function renderBattleState() {
  ui.updateFleetCounters(player1.gameboard, player2.gameboard);

  const isGameOver = phase === "gameover";

  if (gameMode === "cpu") {
    ui.renderBoard(ui.p1BoardEl, player1.gameboard, {
      revealShips: true,
      interactive: false,
    });

    ui.renderBoard(ui.p2BoardEl, player2.gameboard, {
      revealShips: isGameOver,
      interactive: !isGameOver && currentTurn === 1,
      onCellClick: handlePlayerAttack,
    });
  } else {
    // 2-Player Pass-Device: reveal only the active player's fleet
    ui.renderBoard(ui.p1BoardEl, player1.gameboard, {
      revealShips: isGameOver || currentTurn === 1,
      interactive: !isGameOver && currentTurn === 2,
      onCellClick: handlePlayerAttack,
    });

    ui.renderBoard(ui.p2BoardEl, player2.gameboard, {
      revealShips: isGameOver || currentTurn === 2,
      interactive: !isGameOver && currentTurn === 1,
      onCellClick: handlePlayerAttack,
    });
  }
}

function handlePlayerAttack(coord) {
  if (phase !== "battle") return;

  const attackerName = gameMode === "cpu" ? "You" : `Player ${currentTurn}`;
  const defender = currentTurn === 1 ? player2 : player1;
  const result = defender.gameboard.receiveAttack(coord);

  if (defender.gameboard.allShipsSunk()) {
    phase = "gameover";
    ui.setStatus(`${attackerName} sank the entire enemy fleet! Victory!`);
    renderBattleState();
    return;
  }

  if (gameMode === "cpu") {
    currentTurn = 2;
    ui.setStatus(
      result === "hit"
        ? "Direct HIT! Enemy returning fire..."
        : "Splash — Miss! Enemy returning fire..."
    );
    renderBattleState();

    setTimeout(() => {
      if (phase !== "battle") return;
      const cpuAttack = player2.makeRandomAttack(player1.gameboard);

      if (player1.gameboard.allShipsSunk()) {
        phase = "gameover";
        ui.setStatus("Defeat! The Computer sank all your ships.");
        renderBattleState();
        return;
      }

      currentTurn = 1;
      ui.setStatus(
        cpuAttack.result === "hit"
          ? `Enemy HIT your ship at [${cpuAttack.coord}]! Your turn.`
          : `Enemy missed at [${cpuAttack.coord}]. Your turn.`
      );
      renderBattleState();
    }, 350);
  } else {
    const nextPlayer = currentTurn === 1 ? 2 : 1;
    const shotFeedback = result === "hit" ? "Direct HIT!" : "Miss!";
    currentTurn = nextPlayer;

    ui.showPassScreen(
      `Pass Device to Player ${nextPlayer}`,
      `${attackerName} fired at [${coord}] — ${shotFeedback}`,
      () => {
        ui.setStatus(`Player ${nextPlayer}'s Turn — Select a target coordinate.`);
        renderBattleState();
      }
    );
  }
}

// Event Listeners
document.getElementById("rotate-btn").addEventListener("click", () => {
  orientation = orientation === "horizontal" ? "vertical" : "horizontal";
  ui.updateOrientationLabel(orientation);
});

document.addEventListener("keydown", (e) => {
  if (phase === "setup" && (e.key === "r" || e.key === "R")) {
    orientation = orientation === "horizontal" ? "vertical" : "horizontal";
    ui.updateOrientationLabel(orientation);
  }
});

document.getElementById("randomize-btn").addEventListener("click", handleRandomizeSetup);
document.getElementById("start-battle-btn").addEventListener("click", handleStartBattle);
document.getElementById("new-game-btn").addEventListener("click", () => initGame(gameMode));

const cpuBtn = document.getElementById("mode-cpu-btn");
const pvpBtn = document.getElementById("mode-pvp-btn");

cpuBtn.addEventListener("click", () => {
  cpuBtn.classList.add("btn-active");
  pvpBtn.classList.remove("btn-active");
  initGame("cpu");
});

pvpBtn.addEventListener("click", () => {
  pvpBtn.classList.add("btn-active");
  cpuBtn.classList.remove("btn-active");
  initGame("pvp");
});

// Boot initial game
initGame("cpu");