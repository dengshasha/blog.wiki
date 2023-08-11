'use client';
import { validateHeaderValue } from "http";
import { useState, useEffect } from "react";

function isValidAlphabet(str: string) {
  return /^[a-zA-Z]{0,5}[\b]?\r?$/.test(str)
}

const Wordle = (props) => {
    const {answer} = props
    return(
        <div>
          <WordleRow answer={'sweet'} />
        </div>
    )
}

const WordleRow = (props) => {
  const { inputLength=5, answer } = props
  let [inputValue, setInputValue] = useState('')
  let [inputClass, setInputClass] = useState({})
  const inputList = new Array(inputLength).fill('')

  const handleChange = (e) => {
    const currentValue = e.target.value
    if(inputValue.length >= inputLength || !isValidAlphabet(currentValue)) return;
    // enter
    if(e.keyCode === 13) {
      if(currentValue.length === inputLength) {
        validateValue(currentValue)
      }
    }
    setInputValue(currentValue)
  }

  const validateValue = (value) => {
    let currentInputClass = Object.assign({}, inputClass)
    value.forEach((char, index) => {
      if(char === answer[index]) {
        currentInputClass[index] = 'success'
      } else if(answer.includes(char)) {
        currentInputClass[index] = 'pending'
      } else {
        currentInputClass[index] = 'fail'
      }
    });
    setInputClass(currentInputClass)
  }

    return (
      <div className="wordle_container">
        {
          inputList.map((item, index) => (
            <span key={index} className={`wordle_box ${inputClass[index]}`}>{inputValue[index]}</span>
          ))
        }
        <input className="wordle_input" onChange={handleChange} value={inputValue} />
      </div>
    )

}

export default Wordle


