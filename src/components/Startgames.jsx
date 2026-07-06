import React from 'react'
import { styled } from "styled-components";
import diceimg from "../components/images/dices.png";
import { Button } from '../Styled/Button';

const Startgames = ({ toggle }) => {
  return (
    <Container>
      <div>
        <img src={diceimg} alt='diceimg' />
      </div>
      <div className='text'>
        <h1>DICE GAME</h1>
        <Button
          onClick={toggle}
        >
          PLAY NOW</Button>
      </div>
    </Container>
  )
}

export default Startgames

const Container = styled.div`
    
    max-width: 1182px;
    height: 100vh;
    display: flex;
    margin: 0 auto; //browser calculates the left and right margins automatically

    align-items: center;

    .text {
      h1{
        font-size: 96px;
        white-space: nowrap;
      }
    }
`;


// const Button = styled.button`
//     display: flex;
//     flex-direction: column;
//     justify-content: center;
//     align-items: center;
//     padding: 10px 18px;
//     gap: 10px;

//     width: 220px;
//     height: 44px;

//     background-color: black;
//     color: white;
//     border-radius: 25px;
//     border: 1px dashed white;
//     font-size: 16px;
//     transition: 0.5s background ease-in-out;
//     cursor: pointer;

 


//     &:hover{
//       background-color: #918c8c;
//       transition: 0.3s background ease-in-out;
//     }

// `;