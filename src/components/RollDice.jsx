import React, { useState } from 'react'
import one from "../components/images/dice_1.png";
import two from "../components/images/dice_2.png";
import three from "../components/images/dice_3.png";
import four from "../components/images/dice_4.png";
import five from "../components/images/dice_5.png";
import six from "../components/images/dice_6.png";

import { styled } from "styled-components";

const RollDice = ({CurrDice ,roledice}) => {
    // const [CurrDice , SetCurrDice] = useState(1);

    //genarate randome number on math

    // const RandomNumGenerate  = (min, max) => {
    //     return Math.floor(Math.random() * (max - min) +min) ;
    // };

    // const roledice = ()=>{
    //     const randomeNumber = RandomNumGenerate(1,7);
        
    //     SetCurrDice ((prev) => randomeNumber );
    // }

    const diceimages  = [one ,two, three, four, five, six];



    return (
        <DiceContainer>
            <div className='dice' onClick={roledice} >
                <img src= {diceimages [CurrDice-1] }  alt='one' />
            </div>
            <p>Click on Dice to roll</p>
        </DiceContainer >
    )
}

export default RollDice


const DiceContainer = styled.div`
    
        display: flex;
        justify-content: center;
        margin-top: 48px;
        flex-direction: column;
        align-items: center;

    p{
        font-size: 24px;
    }

    .dice{
        cursor: pointer;
    }
`;

