import React, { useReducer } from "react";

export default function UseReducerFun() {

    // reducer function → handles all actions
    const reducer = (number, action) => {
        switch (action) {
            case "INCREMENT": return number + 1;
            case "DECREMENT": return number - 1
            case "RESET": return 0
            default: return number;
        }
    };

    // connect reducer + initial state
    const [number, setNumber] = useReducer(reducer, 0);

    return (
        <div>
            <h3>Count: {number}</h3>
            <button onClick={() => setNumber("INCREMENT")}>+</button>
            <button onClick={() => setNumber("DECREMENT")}>-</button>
            <button onClick={() => setNumber("RESET")}>Reset</button>
        </div>
    );
}



// function handleClick(){
//     setCounter(count+1);
// }