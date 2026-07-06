import React, { useState } from 'react'
import TotalScore from './TotalScore'
import NumSelector from './NumSelector'
import styled from 'styled-components'
import RollDice from './RollDice'
import { Button } from '../Styled/Button'
import Rules from "../components/Rules.jsx";


const GamePlay = () => {
  const [score, setscore] = useState(0);
  const [selectnum, setselectnum] = useState();
  const [CurrDice, SetCurrDice] = useState(1);
  const [error, seterror] = useState();
  const [showrules, setshowrules] = useState(false);


  const RandomNumGenerate = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const roledice = () => {
    const randomeNumber = RandomNumGenerate(1, 7);
    SetCurrDice((prev) => randomeNumber);

    if (!selectnum) {
      seterror("you haven't selected any number!");
      return;
    }
    // seterror("");

    if (selectnum === randomeNumber) {
      setscore((prev) => prev + randomeNumber)
    } else {
      setscore((prev) => prev - 2)
    }
    setselectnum(undefined);

  }


  const resetScore  = () =>{
    setscore(0);
  }


  return (
    <Mainsection>
      <div className='upper_section'>
        <TotalScore score={score} />
        <NumSelector seterror={seterror} error={error} selectnum={selectnum} setselectnum={setselectnum} />
      </div>
      <RollDice CurrDice={CurrDice} roledice={roledice} />
      <div className="btn">
        <Button className='upper-btn' onClick={resetScore}>Reset Game </Button>
        <Button
        onClick={()=> setshowrules((prev) => (!prev))}
        >
          {showrules ? "Hide " : "Show"}  Rules
        </Button>
      </div>

      {showrules && <Rules />}
    </Mainsection>
  )
}

export default GamePlay


const Mainsection = styled.main`

padding: 70px;
.upper_section{
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.btn{
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  gap: 10px;
}

.upper-btn{
  background-color: transparent;
  color: black;
  border: 2px solid black;

   &:hover{
      background-color: #292727;
      transition: 0.3s background ease-in-out;
      color: white;
    }
}




`;