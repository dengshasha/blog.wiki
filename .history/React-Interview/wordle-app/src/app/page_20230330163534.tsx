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
  const { inputLength } = props
  let [inputValueList, setInputValueList] = useState(new Array(5).fill(''))

  const handleKeyUp = (e) => {
    // back
    if(e.keyCode === 8) {
      
    // enter
    } else if(e.keyCode === 13) {

    }
    console.log(e)
  }

  const handleChange = (e) => {
    if(inputValueList.length >= inputLength) return;
    const valueList = e.target.value.split('')

    setInputValueList(valueList.concat(new Array(inputValueList.length-valueList.length).fill('')))
  }

    return (
      <div onKeyUp={handleKeyUp} className="wordle_container">
        {
          inputValueList.map((item, index) => (
            <span className="wordle_box">{item}</span>
          ))
        }
        <input onChange={handleChange} />
      </div>
    )

}

export default Wordle


