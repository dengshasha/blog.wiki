import React, { Component, useState } from "react";

const Wordle = (props) => {
    const {answer} = props
    return(
        new Array(5).fill(1).map((v, i) => (
            <WordleRow key={i} answer={answer} />
        ))
    )
}

const WordleRow = () => {
    let [value, setValue] = useState('')
    const status = {

    }
    const handleChange = (e) => {
        setValue()
    }
    return <input onChange={handleChange} value={value} />

}

const WordleInput = ({onChange}) => {
    return <input onChange={onChange} />
}

