import type { PuzzleSettings } from "../types"

export type PuzzlePieceProps = {
    pieceIndex: number
    settings: PuzzleSettings
}

export default function PuzzlePiece({ pieceIndex, settings: { size, image, cols }}: PuzzlePieceProps) {
    const row = Math.floor(pieceIndex / cols)
    const column = pieceIndex % cols

    return (
        <div className="shrink-0 bg-no-repeat" style={{
            width: size.piece.width + "px",
            height: size.piece.height + "px",
            backgroundImage: `url(${image.path})`,
            backgroundSize: `${size.puzzle.width}px ${size.puzzle.height}px`,
            backgroundPosition: `-${column * size.piece.width}px -${row * size.piece.height}px`,
        }}>
        </div>
    )
}