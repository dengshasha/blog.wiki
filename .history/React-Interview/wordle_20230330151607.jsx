import React, { Component, useState, useEffect } from "react";

const Wordle = (props) => {
    const {answer} = props
    return(
        new Array(5).fill(1).map((v, i) => (
            <WordleRow key={i} answer={answer} />
        ))
    )
}

const WordleRow = () => {
    useEffect(() => {
        
    })
    let [value, setValue] = useState('')
    const status = {

    }
    const handleChange = (e) => {
        setValue()
    }
    return new Array(5).fill('').map((item, index) => (
        <WordleInput />
    ))

}

const WordleInput = ({onChange}) => {
    return <input onChange={onChange} />
}

