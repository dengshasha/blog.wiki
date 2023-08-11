'use client';
import { useState, useEffect } from "react";

const Wordle = (props) => {
    const {answer} = props
    return(
        <div>
          <WordleRow />
        </div>
    )
}

const WordleRow = () => {
    useEffect(() => {
        
    })

    const handleKeyUp = (e) => {
      console.log(e)
    }

    return (
      <div onKeyUp={handleKeyUp}>
        {
          new Array(5).fill('').map((item, index) => (
            <WordleInput />))
        }
        
      </div>
    )

}

const WordleInput = ({onChange}) => {
    return <input onChange={onChange} />
}

export default Wordle


