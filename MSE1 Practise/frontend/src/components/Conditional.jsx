import React from 'react'


export default function Conditional() {


    const isLoggedIn = true;

    return (
        <>
            <div>Conditional</div>

            <h3> {isLoggedIn ? "welcome back" : "retry"}</h3>

        </>
    )
}
