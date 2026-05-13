import { useState } from "react";
import type { PuzzleImage } from "../types";
import { useMeasure } from "@uidotdev/usehooks";
import { getScaledSize, shuffle } from "../utilities";
import PuzzleSlot from "./PuzzleSlot";
import DraggablePuzzlePiece from "./DraggablePuzzlePiece";
import DraggingContext from "./DraggingContext";

type Props = {
  image: PuzzleImage;
  requestedNumPieces: number
};

export default function Puzzle({ image, requestedNumPieces }: Props) {
  const aspectRatio = image.width / image.height;
  const cols = Math.round(Math.sqrt(requestedNumPieces * aspectRatio));
  const rows = Math.round(requestedNumPieces / cols);
  const totalPieces = rows * cols

  const [boxPieces, setBoxPieces] = useState(shuffle(Array.from({ length: totalPieces }, (_, i) => i)))
  const [puzzleSlots, setPuzzleSlots] = useState<(number | null)[]>(Array.from({ length: totalPieces }, () => null))

  const [ref, { width, height }] = useMeasure();
  const size = getScaledSize({ width: width || 0, height: height || 0, rows, cols, image })

  const puzzleSettings = { size, image, rows, cols }

  const onMovePiece = (pieceIndex: number, slotIndex: number) => {
    // Remove the piece from the box and all slots
    const newBox = boxPieces.filter(pIndex => pIndex !== pieceIndex)
    let newSlots = puzzleSlots.map(slotValue => slotValue !== pieceIndex ? slotValue : null)
    // Add to the correct slot
    newSlots = newSlots.map((slotValue, sIndex) => sIndex !== slotIndex ? slotValue : pieceIndex)
    setBoxPieces(newBox)
    setPuzzleSlots(newSlots)
  }

  return (
    <DraggingContext puzzleSettings={puzzleSettings} onMovePiece={onMovePiece}>
      <div className="fixed inset-0 overflow-hidden flex flex-col">
        <div className="p-2 flex overflow-x-auto gap-2">
          {boxPieces.map(pieceIndex => (
            <DraggablePuzzlePiece
              key={pieceIndex}
              pieceIndex={pieceIndex}
              settings={puzzleSettings}
            />
          ))}
        </div>
        <div ref={ref} className="grow flex items-center justify-center overflow-hidden">
          <div
            className="flex flex-wrap bg-slate-900"
            style={{
              width: size.puzzle.width,
              height: size.puzzle.height,
            }}
          >
            {puzzleSlots.map((pieceIndex, slotIndex) => (
              <PuzzleSlot
                key={slotIndex}
                slotIndex={slotIndex}
                pieceIndex={pieceIndex}
                settings={puzzleSettings}
              />
            ))}
          </div>
        </div>
      </div>
    </DraggingContext>
  );
}
