export type PuzzleImage = {
    id: number
    path: string
    width: number
    height: number
}

export type PuzzleScaledSize = {
    puzzle: { width: number, height: number },
    piece: { width: number, height: number },
}

export type PuzzleSettings = {
    rows: number,
    cols: number,
    image: PuzzleImage,
    size: PuzzleScaledSize,
}