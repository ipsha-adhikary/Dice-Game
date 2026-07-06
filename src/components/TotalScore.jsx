import React from 'react'
import { styled } from "styled-components";
const TotalScore = ({score}) => {
    return (

        <TotalScoreContainer>
            <h1> {score} </h1>
            <p>Total Score</p>
        </TotalScoreContainer>

    )
}

export default TotalScore

const TotalScoreContainer = styled.div `

    max-width: 130px;
    /* background-color: red; */
    text-align: center;
    h1{
        font-size: 70px;
        

    }

    p{
        font-size: 24px;
        font-weight: 500px;

    }
`;
