import { useDraggable } from "@dnd-kit/react"
import type { PuzzlePieceProps } from "./PuzzlePiece"
import PuzzlePiece from "./PuzzlePiece"
import clsx from "clsx"

type Props = PuzzlePieceProps & {
    disabled?: boolean
}

export default function DraggablePuzzlePiece({ pieceIndex, disabled = false, ...props }: Props) {
    const { ref, isDragging, isDropping } = useDraggable({
        id: pieceIndex,
        disabled
    })

    return (
        <div ref={ref} className={clsx((isDragging || isDropping) && "opacity-0", !disabled && "outline outline-orange-300 relative")}>
            <PuzzlePiece pieceIndex={pieceIndex} {...props} />
        </div>
    )
}