import { useState } from "react";
import Puzzle from "./components/Puzzle"
import { images } from "./images";
import PuzzlePicker from "./components/PuzzlePicker";

export default function App() {
  const [image, setImage] = useState(images[0])
  const [requestedNumPieces, setRequestedNumPieces] = useState(100)
  const [started, setStarted] = useState(false)

  const startGame = (imageID: number, numPieces: number) => {
    setRequestedNumPieces(numPieces)
    setImage(images.find(i => i.id === imageID)!)
    setStarted(true)
  }

  return (
    <div>
      {!started ?
        <PuzzlePicker onStart={startGame} /> :
        <Puzzle image={image} requestedNumPieces={requestedNumPieces} />
      }
    </div>
  )
}