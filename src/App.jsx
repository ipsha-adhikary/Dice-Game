import { useState } from 'react'
import './App.css'
import Startgames from './components/Startgames'
import GamePlay from './components/GamePlay'
// import { styled } from "styled-components";


function App() {

  const [isGameStarted, setGameStarted] = useState(false)

  const toggleGamePlay = () => {
    setGameStarted((prev) => !prev)
  }

  return (
    <>

      {
        isGameStarted ? <GamePlay /> : <Startgames toggle={toggleGamePlay} />

      }

    </>
  )
}

export default App

// const Button = styled.button ` 

//     background-color: black;
//     color:white;
//     padding: 10px;

//   `;

// < Button >
// this is style component btn
//     </Button >