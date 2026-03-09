// Card prompts in row-major order (5x5). Index 12 = center = Free Space.
export const FREE_SPACE_INDEX = 12;

export const CARD_PROMPTS = [
  "Has a pet at home",
  "Has traveled to 8+ countries",
  "Can speak 3 or more languages",
  "Works in tech",
  "Plays 2 musical instrument",
  "Known the groom for 10+ years",
  "Known the bride for 10+ years",
  "Has met a celebrity",
  "Came from another country for this wedding",
  "Has run a marathon",
  "Loves karaoke",
  "Drinks coffee every day",
  "Prefers tea over coffee",
  "Has lived in more than 4 cities",
  "Has been to Japan",
  "Works in finance",
  "Has changed careers before",
  "Knows how the couple first met",
  "Has traveled with either the bride or groom",
  "Has a birthday this month",
  "Has a hidden talent",
  "Has watched anime in the past year",
  "Is friend with someone here for 10+ years",
  "Has tried making pasta from scratch",
  "Is left-handed",
];

const ROWS = 5;
const COLS = 5;

/** All 12 lines as arrays of cell indices: 5 rows, 5 cols, 2 diagonals */
function getLines() {
  const lines = [];
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) row.push(r * COLS + c);
    lines.push(row);
  }
  for (let c = 0; c < COLS; c++) {
    const col = [];
    for (let r = 0; r < ROWS; r++) col.push(r * COLS + c);
    lines.push(col);
  }
  lines.push([0, 6, 12, 18, 24]);
  lines.push([4, 8, 12, 16, 20]);
  return lines;
}

const LINES = getLines();

/**
 * @param {Record<string, string>} state - cell index -> name
 * @returns {number[][]} indices of winning lines (each line is array of 5 indices)
 */
export function getWinningLines(state) {
  const filled = (i) => i === FREE_SPACE_INDEX || (state[String(i)] && state[String(i)].trim() !== "");
  const winning = [];
  for (const line of LINES) {
    if (line.every(filled)) winning.push(line);
  }
  return winning;
}

export function hasBingo(state) {
  return getWinningLines(state).length > 0;
}
