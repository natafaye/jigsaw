import { DragDropProvider, DragOverlay, type DragEndEvent } from "@dnd-kit/react"
import type { ReactNode } from "react"
import PuzzlePiece from "./PuzzlePiece";
import type { PuzzleSettings } from "../types";

type Props = {
  children: ReactNode
  puzzleSettings: PuzzleSettings
  onMovePiece: (pieceIndex: number, slotIndex: number) => void
}

export default function DraggingContext({ children, puzzleSettings, onMovePiece }: Props) {
  const onDragEnd = ({ operation: { source, target, canceled } }: DragEndEvent) => {
    if (!target || !source || canceled) return;

    const pieceIndex = parseInt(source.id.toString())
    const slotIndex = parseInt(target.id.toString())
    onMovePiece(pieceIndex, slotIndex)
  };

  return (
    <DragDropProvider onDragEnd={onDragEnd}>
      {children}
      <DragOverlay>
        {source => source ? (
          <div className="outline outline-orange-300 pointer-events-none">
            <PuzzlePiece pieceIndex={parseInt(source.id.toString())} settings={puzzleSettings} />
          </div>
        ) : null}
      </DragOverlay>
    </DragDropProvider>
  )
}