import { useDroppable } from "@dnd-kit/react"
import type { PuzzleSettings } from "../types"
import DraggablePuzzlePiece from "./DraggablePuzzlePiece"

type Props = {
    slotIndex: number
    pieceIndex: number | null
    settings: PuzzleSettings
}
export default function PuzzleSlot({ slotIndex, pieceIndex, settings }: Props) {
    const { ref } = useDroppable({
        id: slotIndex,
        disabled: pieceIndex !== null // Can't drop a piece on an occupied spot
    })
    return (
        <div ref={ref} className="shrink-0" style={{
            width: settings.size.piece.width + "px",
            height: settings.size.piece.height + "px",
        }}>
            {pieceIndex !== null && (
                <DraggablePuzzlePiece
                    key={pieceIndex}
                    pieceIndex={pieceIndex}
                    settings={settings}
                    disabled={pieceIndex === slotIndex}
                />
            )}
        </div>
    )
}