import React from 'react'
import Students from './Students'

// function Student(props) {
//     return <h2>My name is {props.name} and age is {props.age}</h2>
// }

export default function Props() {
    return (
        <>
            <div>Props</div>
            <Students name='Prasanna' age='23' />
        </>
    )
}
