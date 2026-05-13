import type { PuzzleImage, PuzzleScaledSize } from "./types";

export const shuffle = <T>(array: T[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    // Generate a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1));
    // Swap elements array[i] and array[j]
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export const getScaledSize = ({
  width,
  height,
  rows,
  cols,
  image,
}: {
  width: number;
  height: number;
  image: PuzzleImage;
  rows: number;
  cols: number;
}): PuzzleScaledSize => {
  const scale = Math.min(width / image.width, height / image.height);
  const puzzleWidth = image.width * scale;
  const puzzleHeight = image.height * scale;
  const pieceWidth = puzzleWidth / cols;
  const pieceHeight = puzzleHeight / rows;
  return {
    puzzle: { width: puzzleWidth, height: puzzleHeight },
    piece: { width: pieceWidth, height: pieceHeight },
  };
};
