import React, { useState } from 'react'
import { styled } from "styled-components";

const NumSelector = ({error, seterror ,selectnum, setselectnum}) => {
    const arrNum = [1, 2, 3, 4, 5, 6];
    // const [selectnum, setselectnum] = useState();
    console.log(selectnum);

    const numSelectorHandler = (val) =>{
        setselectnum(val);
        seterror("");
    }

    return (
        <NumselectorContainer>
            <p className='error'> {error} </p>
            <div className='flex'>
                {arrNum.map((val, i) => {
                    return <Box
                        key={i}
                        onClick={() => numSelectorHandler(val)}
                        isSelected={val === selectnum}
                    > {val} </Box>
                })}
                
            </div>
            <p>Select Number </p>

        </NumselectorContainer>
        // <>
        // <Box> 1 </Box>
        // <Box> 2 </Box>
        // <Box> 3 </Box>
        // <Box> 4 </Box>
        // <Box> 5 </Box>
        // <Box> 6 </Box>
        // </>

    )
}

export default NumSelector


const NumselectorContainer = styled.div`

    display: flex;
    flex-direction: column;
    align-items: end;

    .flex{
        display: flex;
        gap: 24px;
    }

    p{
        font-size: 24px;
        font-weight: 700px;
        margin-top: 12px;
    }

    .error{
        color: red;
    }

`;
const Box = styled.div`
    height: 72px;
    width: 72px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    background-color: ${(props) => props.isSelected ? "black" : "white"};
    color: ${(props) => props.isSelected ? "white" : "black"};

`;
