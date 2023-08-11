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

const WordleRow = (props) => {
  const { inputLength=5 } = props
  let [inputValue, setInputValue] = useState(new Array(5).fill(''))
  const inputList = new Array(inputLength).fill('')
  const handleKeyUp = (e) => {
    // back
    if(e.keyCode === 8) {
      
    // enter
    } else if(e.keyCode === 13) {

    }
    console.log(e)
  }

  const handleChange = (e) => {
    if(inputValue.length >= inputLength) return;
    setInputValue(e.target.value)
  }

    return (
      <div onKeyUp={handleKeyUp} className="wordle_container">
        {
          inputList.map((item, index) => (
            <span className="wordle_box">{item}</span>
          ))
        }
        <input onChange={handleChange} value={inputValue} />
      </div>
    )

}

export default Wordle


