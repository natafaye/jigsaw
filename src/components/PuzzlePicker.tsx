import { useState } from "react";
import RadioInput from "./RadioInput";
import { images } from "../images";

const PIECES_OPTIONS = [20, 50, 100, 200]

type Props = {
    onStart: (imageID: number, numPieces: number) => void
}

export default function PuzzlePicker({ onStart }: Props) {
  const [imageValue, setImageValue] = useState(0)
  const [numberValue, setNumberValue] = useState(100)

  const onStartClick = () => {
    onStart(imageValue, numberValue)
  }

  return (
    <div className="mx-auto bg-slate-800 text-white max-w-4xl p-7">
        <h1 className="font-bold text-4xl text-slate-100 mb-8">Jigsaw Puzzle</h1>
        <div className="flex flex-wrap gap-3 justify-between">
          {images.map(image => (
            <RadioInput key={image.id} value={image.id} name="image" checked={imageValue === image.id} onChange={() => setImageValue(image.id)}>
              <div className="w-40 h-40 bg-contain bg-no-repeat bg-center" style={{ backgroundImage: `url(${image.path})` }}>
              </div>
            </RadioInput>
          ))}
        </div>
        <div className="flex justify-between gap-4 my-8">
            { PIECES_OPTIONS.map(number => (
                <RadioInput key={number} value={number} name="pieces" checked={number === numberValue} onChange={() => setNumberValue(number)}>
                    {number} pieces
                </RadioInput>
            ))}
        </div>
        <div className="text-end">
            <button className="bg-slate-600 text-lg px-6 py-2 rounded" onClick={onStartClick}>Start</button>
        </div>
      </div>
  )
}