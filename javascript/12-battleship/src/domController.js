const FLEET_BLUEPRINT = [
  { name: "Carrier", length: 5 },
  { name: "Battleship", length: 4 },
  { name: "Cruiser", length: 3 },
  { name: "Submarine", length: 3 },
  { name: "Destroyer", length: 2 },
];

class DOMController {
  constructor() {
    this.statusText = document.getElementById("status-text");
    this.setupPanel = document.getElementById("setup-panel");
    this.shipDock = document.getElementById("ship-dock");
    this.rotateBtn = document.getElementById("rotate-btn");
    this.startBattleBtn = document.getElementById("start-battle-btn");
    this.p1BoardEl = document.getElementById("p1-board");
    this.p2BoardEl = document.getElementById("p2-board");
    this.p1TitleEl = document.getElementById("p1-board-title");
    this.p2TitleEl = document.getElementById("p2-board-title");
    this.p1ShipsLeftEl = document.getElementById("p1-ships-left");
    this.p2ShipsLeftEl = document.getElementById("p2-ships-left");
    this.passOverlay = document.getElementById("pass-overlay");
    this.passTitle = document.getElementById("pass-title");
    this.passSubtitle = document.getElementById("pass-subtitle");
    this.passReadyBtn = document.getElementById("pass-ready-btn");
  }

  setStatus(message) {
    this.statusText.textContent = message;
  }

  setBoardTitles(p1Title, p2Title) {
    this.p1TitleEl.textContent = p1Title;
    this.p2TitleEl.textContent = p2Title;
  }

  updateOrientationLabel(orientation) {
    const label = orientation === "horizontal" ? "Horizontal" : "Vertical";
    this.rotateBtn.textContent = `Axis: ${label} (R)`;
  }

  toggleSetupPanel(visible) {
    this.setupPanel.classList.toggle("hidden", !visible);
  }

  setStartEnabled(enabled) {
    this.startBattleBtn.disabled = !enabled;
  }

  renderShipDock(deployedIndices, selectedIndex, onSelectShip, onDragStartShip) {
    this.shipDock.innerHTML = "";

    FLEET_BLUEPRINT.forEach((shipSpec, index) => {
      const isDeployed = deployedIndices.has(index);
      const item = document.createElement("div");
      item.className = "dock-ship";
      if (isDeployed) item.classList.add("deployed");
      if (!isDeployed && index === selectedIndex) item.classList.add("selected");

      item.draggable = !isDeployed;
      item.dataset.shipIndex = String(index);

      const label = document.createElement("span");
      label.textContent = `${shipSpec.name} (${shipSpec.length})`;

      const blocks = document.createElement("div");
      blocks.className = "dock-blocks";
      for (let i = 0; i < shipSpec.length; i++) {
        const block = document.createElement("span");
        block.className = "dock-block";
        blocks.appendChild(block);
      }

      item.append(label, blocks);

      if (!isDeployed) {
        item.addEventListener("click", () => onSelectShip(index));
        item.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", String(index));
          onDragStartShip(index);
        });
      }

      this.shipDock.appendChild(item);
    });
  }

  renderBoard(boardEl, gameboard, options = {}) {
    const {
      revealShips = false,
      interactive = false,
      placementMode = false,
      onCellClick = null,
      onCellHover = null,
      onCellLeave = null,
      onCellDrop = null,
    } = options;

    boardEl.innerHTML = "";

    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 10; x++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.x = String(x);
        cell.dataset.y = String(y);

        const key = `${x},${y}`;
        const ship = gameboard.getShipAt([x, y]);
        const isAttacked = gameboard.attackedCoords.has(key);

        if (revealShips && ship !== null) {
          cell.classList.add("ship");
        }

        if (isAttacked) {
          if (ship !== null) {
            cell.classList.add("hit");
            if (ship.isSunk()) {
              cell.classList.add("sunk");
            }
          } else {
            cell.classList.add("miss");
          }
        } else if (interactive) {
          cell.classList.add("targetable");
          if (onCellClick) {
            cell.addEventListener("click", () => onCellClick([x, y]));
          }
        }

        if (placementMode) {
          if (onCellClick) {
            cell.addEventListener("click", () => onCellClick([x, y]));
          }
          if (onCellHover) {
            cell.addEventListener("mouseenter", () => onCellHover([x, y]));
          }
          if (onCellLeave) {
            cell.addEventListener("mouseleave", () => onCellLeave());
          }
          if (onCellDrop) {
            cell.addEventListener("dragover", (e) => {
              e.preventDefault();
              if (onCellHover) onCellHover([x, y]);
            });
            cell.addEventListener("drop", (e) => {
              e.preventDefault();
              onCellDrop([x, y]);
            });
          }
        }

        boardEl.appendChild(cell);
      }
    }
  }

  highlightPlacementPreview(boardEl, gameboard, [startX, startY], length, orientation) {
    this.clearPlacementPreview(boardEl);
    if (!length) return;

    const coords = [];
    let isValid = true;

    for (let i = 0; i < length; i++) {
      const x = orientation === "horizontal" ? startX + i : startX;
      const y = orientation === "vertical" ? startY + i : startY;
      if (x < 0 || x >= 10 || y < 0 || y >= 10 || gameboard.getShipAt([x, y]) !== null) {
        isValid = false;
      }
      coords.push([x, y]);
    }

    const previewClass = isValid ? "preview-valid" : "preview-invalid";
    for (const [x, y] of coords) {
      const cell = boardEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
      if (cell) cell.classList.add(previewClass);
    }
  }

  clearPlacementPreview(boardEl) {
    boardEl
      .querySelectorAll(".preview-valid, .preview-invalid")
      .forEach((cell) => cell.classList.remove("preview-valid", "preview-invalid"));
  }

  updateFleetCounters(p1Board, p2Board) {
    const p1Alive = p1Board.ships.filter((s) => !s.isSunk()).length;
    const p2Alive = p2Board.ships.filter((s) => !s.isSunk()).length;
    this.p1ShipsLeftEl.textContent = `Ships: ${p1Alive}`;
    this.p2ShipsLeftEl.textContent = `Ships: ${p2Alive}`;
  }

  showPassScreen(title, subtitle, onReady) {
    this.passTitle.textContent = title;
    this.passSubtitle.textContent = subtitle;
    this.passOverlay.classList.remove("hidden");

    const handler = () => {
      this.passOverlay.classList.add("hidden");
      this.passReadyBtn.removeEventListener("click", handler);
      onReady();
    };
    this.passReadyBtn.addEventListener("click", handler);
  }
}

export { FLEET_BLUEPRINT };
export default DOMController;