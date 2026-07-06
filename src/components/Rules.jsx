import React from 'react'
import { styled } from "styled-components";
const Rules = () => {
    return (
        <RulesContainer>
            <h1>How to play dice game</h1>
            <div className="text">
                <ul>
                    <li>Select any number at the top</li>
                    <li>click on dice image</li>
                    <li>after click on  dice  if selected number is equal to dice number you will get same point as dice</li>
                    <li>if you get wrong guess then  2 point will be dedcuted</li>
                </ul>
            </div>
        </RulesContainer>
    )
}

export default Rules

const RulesContainer = styled.div`
margin: 0 auto;
margin-top: 24px;

    width: 794px;
    height: 150px;
    background-color: #FBF1F1;
    padding: 20px;

    h2{
        font-size: 24px;
    }

    .text {
        margin-top: 24px;
    }
`;
{/* <p>Select any number at the top</p>
                <p>click on dice image</p>
                <p>after click on  dice  if selected number is equal to dice number you will get same point as dice </p>
                <p>if you get wrong guess then  2 point will be dedcuted </p> */}
