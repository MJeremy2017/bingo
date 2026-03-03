// Card prompts in row-major order (5x5). Index 12 = center = Free Space.
export const FREE_SPACE_INDEX = 12;

export const CARD_PROMPTS = [
  "Has a pet",
  "Loves sushi",
  "Has traveled abroad",
  "Can whistle",
  "Free Space",
  "Plays a musical instrument",
  "Favorite color is blue",
  "Has a nickname",
  "Likes to dance",
  "Can speak 2+ languages",
  "Has met a celebrity",
  "Has a twin or lookalike",
  "Owns something handmade",
  "Likes horror movies",
  "Loves coffee",
  "Can ride a bike",
  "Favorite season is winter",
  "Has a birthday this month",
  "Is left-handed",
  "Watches anime or cartoons",
  "Has broken a bone",
  "Loves chocolate",
  "Enjoys hiking",
  "Has a green thumb",
  "Favorite movie is a comedy",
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
