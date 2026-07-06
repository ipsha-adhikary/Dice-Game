import { styled } from "styled-components";

export const Button = styled.button`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 10px 18px;
    gap: 10px;

    width: 220px;
    height: 44px;

    background-color: black;
    color: white;
    border-radius: 25px;
    border: 2px solid black;
    font-size: 16px;
    transition: 0.5s background ease-in-out;
    cursor: pointer;

 


    &:hover{
      background-color: #fff9f9;
      transition: 0.3s background ease-in-out;
      color: black;
      
    }

`;