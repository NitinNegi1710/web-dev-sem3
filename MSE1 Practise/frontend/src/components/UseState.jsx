import React from 'react'
import { useState } from 'react'

export default function UseState() {

    const [counter, setcounter] = useState(0)

    function handleClickSub() {
        setcounter(counter - 1)
    }
    function handleClickAdd() {
        setcounter(counter + 1)
    }

    return (
        <>
            <div>UseState</div>
            <h2>{counter}</h2>
            <button onClick={handleClickSub}>-</button>
            <button onClick={handleClickAdd}>+</button>
        </>
    )
}
